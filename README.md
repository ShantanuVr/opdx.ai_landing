# OPDX Landing Page

A modern, responsive Single Page Application (SPA) built with Next.js 16, TypeScript, and Tailwind CSS.

## Features

- 🚀 **Next.js 16** with App Router
- ⚡ **Static Export** - Configured for SPA mode
- 🎨 **Tailwind CSS v4** - Modern styling with design tokens
- 📱 **Fully Responsive** - Mobile-first design
- ✨ **Smooth Animations** - Scroll-triggered animations
- 🎯 **TypeScript** - Type-safe development
- 🔧 **Optimized** - Performance-focused build

## Project Structure

```
opdx.ai_landing/
├── app/
│   ├── layout.tsx      # Root layout
│   ├── page.tsx        # Main landing page
│   └── globals.css     # Global styles and design tokens
├── components/
│   ├── ui/             # Reusable UI components
│   │   ├── Button.tsx
│   │   ├── Card.tsx
│   │   ├── Section.tsx
│   │   ├── Container.tsx
│   │   └── AnimateOnScroll.tsx
│   └── sections/       # Landing page sections
│       ├── Navbar.tsx
│       ├── Hero.tsx
│       ├── Features.tsx
│       ├── About.tsx
│       ├── CTA.tsx
│       └── Footer.tsx
├── public/            # Static assets
└── next.config.ts     # Next.js configuration (SPA mode)
```

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm, yarn, or pnpm

### Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Preview production build
npm start
```

Open [http://localhost:3000](http://localhost:3000) to view the application.

## Development

The project is configured as a Single Page Application with static export:

- **SPA Mode**: `output: 'export'` in `next.config.ts`
- **Image Optimization**: Disabled for static export (using `unoptimized: true`)
- **TypeScript**: Strict mode enabled
- **Path Aliases**: `@/*` maps to project root

## Design System

The design system uses CSS custom properties (variables) defined in `app/globals.css`:

- **Colors**: Primary, secondary, accent, text, and semantic colors
- **Spacing**: Consistent spacing scale
- **Typography**: Geist Sans and Geist Mono fonts
- **Border Radius**: Standardized radius values

## Deployment

### Static Export

The project is configured for static export. After building:

```bash
npm run build
```

The static files will be in the `out/` directory, ready to deploy to any static hosting service.

### Deployment Options

- **Vercel**: Connect your repository for automatic deployments
- **Netlify**: Deploy the `out/` directory
- **GitHub Pages**: Deploy the `out/` directory
- **AWS S3 + CloudFront**: Upload `out/` directory to S3
- **Any Static Host**: Upload the `out/` directory

### Environment Variables

No environment variables are required for static export.

## Customization

### Updating Design Tokens

Edit `app/globals.css` to update colors, spacing, and other design tokens.

### Adding Sections

1. Create a new component in `components/sections/`
2. Import and add it to `app/page.tsx`
3. Use the `Section` and `SectionHeader` components for consistency

### Modifying Components

All UI components are in `components/ui/` and can be customized as needed.

## Performance

- ✅ Static generation for optimal performance
- ✅ Code splitting and lazy loading
- ✅ Optimized images (when using Next.js Image component)
- ✅ CSS optimization with Tailwind
- ✅ Scroll-triggered animations for better UX

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

Private - All rights reserved

## Notes

- The Figma design integration is pending file access permissions
- Design tokens can be updated once Figma access is resolved
- All components are built with accessibility in mind
