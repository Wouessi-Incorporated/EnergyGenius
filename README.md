# EnergyGenius Africa

A professional Next.js web application for EnergyGenius Africa, featuring multilingual support (English/French) and modern web technologies.

## 🚀 Features

- **Multilingual Support**: Full English and French localization using next-intl
- **Modern Stack**: Built with Next.js 14, React 18, and TypeScript
- **Responsive Design**: TailwindCSS for beautiful, mobile-first UI
- **Type Safety**: Full TypeScript support with Zod validation
- **SEO Optimized**: Server-side rendering and meta tag management
- **Professional Structure**: Clean, maintainable codebase

## 📋 Prerequisites

- Node.js 18.x or higher
- npm or yarn package manager

## 🛠️ Installation

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Set up environment variables**:
   ```bash
   cp .env.example .env.local
   ```

3. **Run development server**:
   ```bash
   npm run dev
   ```

4. **Open your browser**:
   - English: http://localhost:3000/en
   - French: http://localhost:3000/fr

## 📦 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint

## 🏗️ Project Structure

```
EnergyGenius/
├── app/                    # Next.js app directory
│   └── [locale]/          # Internationalized routes
│       ├── layout.tsx     # Root layout
│       ├── page.tsx       # Home page
│       ├── services/      # Services page
│       ├── partners/      # Partners page
│       └── ...
├── components/            # Reusable React components
│   ├── Footer.tsx
│   ├── WhatsAppChat.tsx
│   └── CookieBanner.tsx
├── messages/              # i18n translation files
│   ├── en.json           # English translations
│   └── fr.json           # French translations
├── public/               # Static assets
│   └── assets/
│       ├── brand/        # Brand assets
│       ├── stock/        # Stock images
│       └── pdfs/         # PDF documents
├── lib/                  # Utility libraries
├── docs/                 # Documentation
└── config/               # Configuration files
```

## 🌍 Internationalization

This project uses `next-intl` for internationalization. Translation files are located in the `messages/` directory:

- `messages/en.json` - English translations
- `messages/fr.json` - French translations

## 🚀 Deployment

### Production Build

```bash
npm run build
npm start
```

### Environment Variables

Create a `.env.local` file with the following variables:

```env
NEXT_PUBLIC_SITE_URL=https://energygenius.africa
NEXT_PUBLIC_WHATSAPP_NUMBER=+1234567890
```

## 📄 License

Copyright © 2024 EnergyGenius Africa. All rights reserved.

## 🤝 Support

For support, email support@energygenius.africa or contact us through our website.
