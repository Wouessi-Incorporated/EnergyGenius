# Contributing to EnergyGenius Africa

Thank you for your interest in contributing to EnergyGenius Africa! This document provides guidelines and standards for development.

## Development Setup

1. **Fork and Clone**:
   ```bash
   git clone <your-fork-url>
   cd EnergyGenius
   ```

2. **Install Dependencies**:
   ```bash
   npm install
   ```

3. **Create Environment File**:
   ```bash
   cp .env.example .env.local
   ```

4. **Start Development Server**:
   ```bash
   npm run dev
   ```

## Code Standards

### TypeScript

- Use TypeScript for all new files
- Avoid `any` types - use proper typing
- Use interfaces for object shapes
- Use type aliases for unions and complex types

### React Components

- Use functional components with hooks
- Keep components small and focused
- Use proper prop typing with TypeScript
- Follow the single responsibility principle

### File Naming

- Components: `PascalCase.tsx` (e.g., `Header.tsx`)
- Utilities: `camelCase.ts` (e.g., `formatDate.ts`)
- Pages: `lowercase` or `kebab-case` (e.g., `about.tsx`, `contact-us.tsx`)

### Code Style

We use Prettier and ESLint for code formatting:

```bash
# Format code
npm run format

# Lint code
npm run lint
```

### Commit Messages

Follow conventional commits:

```
feat: add new feature
fix: bug fix
docs: documentation changes
style: formatting changes
refactor: code refactoring
test: adding tests
chore: maintenance tasks
```

Examples:
```
feat: add contact form validation
fix: resolve mobile menu overflow issue
docs: update deployment guide
```

## Internationalization (i18n)

### Adding New Translations

1. Add keys to both `messages/en.json` and `messages/fr.json`
2. Use the `useTranslations` hook in components:

```tsx
import { useTranslations } from 'next-intl';

export default function MyComponent() {
  const t = useTranslations('MyComponent');
  return <h1>{t('title')}</h1>;
}
```

3. Organize translations by component/page:

```json
{
  "MyComponent": {
    "title": "Welcome",
    "description": "This is a description"
  }
}
```

## Component Structure

### Recommended Component Pattern

```tsx
import { useTranslations } from 'next-intl';

interface MyComponentProps {
  title: string;
  description?: string;
}

export default function MyComponent({ title, description }: MyComponentProps) {
  const t = useTranslations('MyComponent');

  return (
    <div className="container">
      <h1>{title}</h1>
      {description && <p>{description}</p>}
    </div>
  );
}
```

## Styling Guidelines

### TailwindCSS

- Use Tailwind utility classes
- Create custom classes in `globals.css` for repeated patterns
- Follow mobile-first responsive design
- Use Tailwind's color palette

### CSS Best Practices

- Avoid inline styles
- Use semantic class names
- Keep specificity low
- Use CSS variables for theme values

## Testing

### Before Submitting

- [ ] Code builds without errors: `npm run build`
- [ ] No TypeScript errors: `npm run type-check`
- [ ] Code is formatted: `npm run format`
- [ ] No linting errors: `npm run lint`
- [ ] Test in both English and French
- [ ] Test on mobile and desktop

## Pull Request Process

1. **Create a Branch**:
   ```bash
   git checkout -b feature/your-feature-name
   ```

2. **Make Changes**:
   - Write clean, documented code
   - Follow the code standards above
   - Test thoroughly

3. **Commit Changes**:
   ```bash
   git add .
   git commit -m "feat: your feature description"
   ```

4. **Push to Your Fork**:
   ```bash
   git push origin feature/your-feature-name
   ```

5. **Create Pull Request**:
   - Provide clear description
   - Reference any related issues
   - Include screenshots for UI changes

## Project Structure

```
EnergyGenius/
├── app/                    # Next.js App Router
│   └── [locale]/          # Internationalized routes
│       ├── layout.tsx     # Root layout
│       ├── page.tsx       # Home page
│       └── .../           # Other pages
├── components/            # Reusable components
├── lib/                   # Utility functions
├── messages/              # i18n translations
│   ├── en.json
│   └── fr.json
├── public/               # Static assets
└── config/               # Configuration files
```

## Questions?

If you have questions, please:
- Check existing documentation
- Review closed issues
- Open a new issue for discussion

## License

By contributing, you agree that your contributions will be licensed under the same license as the project.
