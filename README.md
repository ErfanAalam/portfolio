# Erfan Aalam - Portfolio Website

A modern, interactive portfolio website showcasing my work as a Fullstack Developer & App Developer. Built with Next.js, React, and TypeScript, featuring smooth animations, custom cursor effects, and a beautiful UI.

🌐 **Live Website:** [https://erfanaalam.in](https://erfanaalam.in)

## 👨‍💻 About Me

I'm **Erfan Aalam**, a Fullstack Developer specializing in web and mobile app development. I help startups and businesses turn ideas into fast, scalable, real-world products.

- 🏢 Currently working as Senior Software Developer
- 💻 Full-stack expertise with modern technologies
- 📱 Mobile app development (Android & iOS)
- 🚀 Building production-grade applications

## ✨ Features

- 🎨 **Modern UI/UX** - Beautiful, responsive design with smooth animations
- 🌓 **Dark/Light Mode** - Theme switching with smooth splash animation
- 🖱️ **Custom Cursor** - Interactive cursor follower (desktop only)
- 📱 **Fully Responsive** - Optimized for all screen sizes
- ⚡ **Performance Optimized** - Fast loading and smooth interactions
- 🎭 **3D Effects** - Interactive hover effects and animations
- 🎯 **SEO Optimized** - Structured data and meta tags
- 🎨 **Custom Scrollbar** - Modern, sleek scrollbar design

## 🛠️ Tech Stack

- **Framework:** Next.js 16 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4
- **Animations:** Framer Motion
- **Icons:** React Icons
- **Contact form email:** Nodemailer
- **Fonts:** Inter, Bodoni Moda, Playfair Display

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ 
- npm, yarn, pnpm, or bun

### Installation

1. Clone the repository:
```bash
git clone https://github.com/ErfanAalam/portfolio.git
cd portfolio
```

2. Install dependencies:
```bash
npm install
# or
yarn install
# or
pnpm install
```

3. Set up the contact form email:
```bash
cp .env.example .env.local
```
Fill in `SMTP_USER` and `SMTP_PASS`. For Gmail, `SMTP_PASS` must be an
[App Password](https://myaccount.google.com/apppasswords). Add the same
variables to your hosting provider for production.

4. Run the development server:
```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser

## 📁 Project Structure

```
portfolio/
├── src/
│   ├── app/              # Next.js app router
│   │   ├── layout.tsx   # Root layout
│   │   ├── page.tsx     # Home page
│   │   ├── api/contact/ # Contact form email endpoint
│   │   └── globals.css  # Global styles & custom scrollbar
│   └── components/       # React components
│       ├── Header.tsx   # Navigation header
│       ├── Hero.tsx     # Hero section
│       ├── About.tsx    # About section
│       ├── Skills.tsx   # Skills section
│       ├── Projects.tsx # Projects showcase
│       ├── Contact.tsx  # Contact section
│       ├── Footer.tsx   # Footer
│       ├── CursorFollower.tsx  # Custom cursor
│       ├── ThemeProvider.tsx    # Theme management
│       └── ThemeTransition.tsx # Theme transition animation
```

## 🎨 Key Components

- **Header** - Fixed navigation with mobile menu and theme toggle
- **Hero** - Eye-catching hero section with animations
- **About** - Interactive about section with 3D cards and particles
- **Projects** - Modern project showcase with hover effects
- **Skills** - Skills display with animations
- **Contact** - Contact form section
- **CursorFollower** - Custom cursor that follows mouse (desktop only)
- **ThemeTransition** - Smooth theme switching animation

## 🌐 Deployment

The easiest way to deploy is using [Vercel](https://vercel.com):

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/ErfanAalam/portfolio)

Or deploy to any platform that supports Next.js:
- Vercel (Recommended)
- Netlify
- AWS Amplify
- Railway
- Render

## 📧 Contact & Links

- **Website:** [https://erfanaalam.in](https://erfanaalam.in)
- **GitHub:** [@ErfanAalam](https://github.com/ErfanAalam)
- **LinkedIn:** [erfanaalam](https://www.linkedin.com/in/erfanaalam/)
- **Twitter/X:** [@ErfanAalam03](https://x.com/ErfanAalam03)

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

---

Built with ❤️ by [Erfan Aalam](https://erfanaalam.in)
