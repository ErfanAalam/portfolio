import { ImageResponse } from 'next/og';

export const alt = 'Erfan Aalam - Fullstack Developer Portfolio';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          padding: 90,
          background: 'linear-gradient(135deg, #0d0d0d 0%, #1f2937 100%)',
          color: '#f9fafb',
        }}
      >
        <div style={{ fontSize: 100, fontWeight: 700 }}>Erfan Aalam</div>
        <div style={{ fontSize: 44, color: '#d1d5db', marginTop: 20 }}>
          Full Stack & Mobile App Developer
        </div>
        <div style={{ fontSize: 30, color: '#9ca3af', marginTop: 60 }}>
          erfanaalam.in
        </div>
      </div>
    ),
    size
  );
}
