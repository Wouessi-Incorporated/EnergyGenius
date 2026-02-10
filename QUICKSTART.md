# 🚀 Quick Start Guide - EnergyGenius Africa

## ✅ Current Status

**The project is now running!** 🎉

- **Development Server**: http://localhost:3001
- **Status**: ✅ Running and compiling successfully
- **Framework**: Next.js 14.2.5
- **Languages**: English (`/en`) and French (`/fr`)

## 🌐 Access Your Application

Open your browser and visit:

- **English Version**: http://localhost:3001/en
- **French Version**: http://localhost:3001/fr

## 📱 Available Pages

The following pages are available and compiling:

1. **Home** - `/en` or `/fr`
2. **Services** - `/en/services` or `/fr/services`
3. **Partners** - `/en/partners` or `/fr/partners`
4. **How It Works** - `/en/how-it-works` or `/fr/how-it-works`
5. **Pricing** - `/en/pricing` or `/fr/pricing`
6. **Privacy** - `/en/privacy` or `/fr/privacy`
7. **Confidentiality** - `/en/confidentiality` or `/fr/confidentiality`

## 🛠️ Development Commands

### Stop the Server
Press `Ctrl + C` in the terminal where the server is running

### Restart the Server
```bash
npm run dev
```

### Build for Production
```bash
npm run build
```

### Run Production Build
```bash
npm start
```

### Check for Errors
```bash
npm run lint          # Check code quality
npm run type-check    # Check TypeScript types
```

## 📝 Making Changes

### 1. Edit Content
- **Translations**: Edit `messages/en.json` and `messages/fr.json`
- **Styles**: Edit `app/globals.css` or component files
- **Components**: Edit files in `components/` directory

### 2. Add New Pages
Create new files in `app/[locale]/your-page/page.tsx`

### 3. Hot Reload
Changes are automatically reflected in the browser (hot reload enabled)

## 🎨 Customization

### Update Colors
Edit `tailwind.config.ts`:
```typescript
colors: {
  egNavy: "#1F2A44",    // Primary navy color
  egBlue: "#1E8FE6",    // Accent blue
  egGrey: "#E7EEF6",    // Light grey
  egDark: "#0B1220"     // Dark text
}
```

### Update Environment Variables
Edit `.env.local` for local development settings

## 📚 Documentation

- **Full Documentation**: See `README.md`
- **Deployment Guide**: See `DEPLOYMENT.md`
- **Contributing**: See `CONTRIBUTING.md`
- **Project Status**: See `PROJECT_STATUS.md`

## ⚡ Pro Tips

1. **Use Path Aliases**: Import with `@/components/...` instead of relative paths
2. **Format Code**: Run `npm run format` before committing
3. **Check Types**: Run `npm run type-check` to catch TypeScript errors
4. **Test Both Languages**: Always test changes in both `/en` and `/fr`

## 🐛 Troubleshooting

### Port Already in Use
The server automatically tries port 3001 if 3000 is busy

### Changes Not Showing
1. Hard refresh browser: `Ctrl + Shift + R`
2. Clear Next.js cache: `npm run clean` then `npm install`

### Build Errors
```bash
# Clean and reinstall
rm -rf .next node_modules
npm install
npm run dev
```

## 📞 Need Help?

- Check `README.md` for detailed setup instructions
- Review `DEPLOYMENT.md` for production deployment
- See `CONTRIBUTING.md` for development guidelines

---

**Happy Coding! 🚀**

The server is running at: **http://localhost:3001**
