import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

export const runtime = 'nodejs';

const EMAIL_PATTERN = /^[^\s@<>,;:"]+@[^\s@<>,;:"]+\.[^\s@<>,;:"]+$/;
const LIMITS = { name: 100, email: 254, message: 5000 };

// Best-effort limit: kept in memory, so it applies per server instance.
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const recentRequests = new Map<string, number[]>();

function isRateLimited(ip: string) {
  const now = Date.now();
  for (const [key, times] of recentRequests) {
    const active = times.filter((time) => now - time < WINDOW_MS);
    if (active.length) recentRequests.set(key, active);
    else recentRequests.delete(key);
  }

  const times = recentRequests.get(ip) ?? [];
  if (times.length >= MAX_PER_WINDOW) return true;
  recentRequests.set(ip, [...times, now]);
  return false;
}

function escapeHtml(value: string) {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

const fail = (error: string, status: number) =>
  NextResponse.json({ error }, { status });

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    const parsed: unknown = await request.json();
    if (!parsed || typeof parsed !== 'object') throw new Error('Not an object');
    body = parsed as Record<string, unknown>;
  } catch {
    return fail('Invalid request.', 400);
  }

  // Honeypot: hidden from people, so only bots fill it in.
  if (body.company) return NextResponse.json({ ok: true });

  const text = (key: string) =>
    typeof body[key] === 'string' ? (body[key] as string).trim() : '';
  const name = text('name').replace(/\s+/g, ' ');
  const email = text('email');
  const message = text('message');

  if (!name || !email || !message) {
    return fail('Please fill in your name, email and message.', 400);
  }
  if (!EMAIL_PATTERN.test(email)) {
    return fail('Please enter a valid email address.', 400);
  }
  if (
    name.length > LIMITS.name ||
    email.length > LIMITS.email ||
    message.length > LIMITS.message
  ) {
    return fail('Your message is too long.', 400);
  }

  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, CONTACT_TO_EMAIL } =
    process.env;
  if (!SMTP_USER || !SMTP_PASS) {
    console.error('Contact form: SMTP_USER and SMTP_PASS must be set.');
    return fail('Email is not available right now.', 503);
  }

  const ip =
    request.headers.get('x-forwarded-for')?.split(',')[0].trim() || 'unknown';
  if (isRateLimited(ip)) {
    return fail('Too many messages. Please try again in a few minutes.', 429);
  }

  const port = Number(SMTP_PORT) || 465;
  const transporter = nodemailer.createTransport({
    host: SMTP_HOST || 'smtp.gmail.com',
    port,
    secure: port === 465,
    requireTLS: port === 587,
    auth: { user: SMTP_USER, pass: SMTP_PASS },
    connectionTimeout: 10_000,
    greetingTimeout: 10_000,
    socketTimeout: 15_000,
  });

  try {
    await transporter.sendMail({
      from: { name: 'Portfolio Contact', address: SMTP_USER },
      to: CONTACT_TO_EMAIL || SMTP_USER,
      replyTo: { name, address: email },
      subject: `New portfolio enquiry from ${name}`,
      text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
      html: `
        <div style="font-family:Arial,sans-serif;max-width:600px;color:#1f2937">
          <h2>New portfolio enquiry</h2>
          <p><strong>Name:</strong> ${escapeHtml(name)}</p>
          <p><strong>Email:</strong> ${escapeHtml(email)}</p>
          <p style="white-space:pre-wrap;padding:16px;background:#f3f4f6;border-radius:8px">${escapeHtml(message)}</p>
          <p style="color:#6b7280;font-size:13px">Reply to this email to answer ${escapeHtml(name)} directly.</p>
        </div>`,
    });
  } catch (error) {
    console.error('Contact form: failed to send email.', error);
    return fail('Your message could not be sent.', 502);
  }

  return NextResponse.json({ ok: true });
}
