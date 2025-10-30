# Legacy Marketing Site

A modern marketing website for Legacy, a platform that helps families and friends preserve memories through AI-assisted storytelling, QR-linked memorials, and Yin-Yang inspired duality between In Honor and In Memory.

## Features

- 🎨 **Fall-inspired color palette** - Warm, emotional tones with natural textures
- 🎭 **Yin-Yang philosophy** - Visual representation of balance between celebration and reflection
- 🌗 **Dark mode support** - Elegant dark theme with smooth transitions
- ✨ **Framer Motion animations** - Smooth, subtle motion throughout
- 📱 **Fully responsive** - Optimized for all devices
- ♿ **Accessible** - Built with accessibility best practices

## Tech Stack

- **Next.js 15** - App Router with TypeScript
- **TailwindCSS v4** - Custom fall color palette
- **shadcn/ui** - Button, Card, Accordion components
- **Framer Motion** - Section transitions and animations
- **Inter + Playfair Display** - Typography system

## Getting Started

```bash
# Install dependencies
pnpm install

# Run development server
pnpm dev

# Build for production
pnpm build

# Start production server
pnpm start
```

## Project Structure

```
src/
├── app/
│   ├── layout.tsx          # Root layout with fonts and theme
│   ├── page.tsx            # Homepage assembly
│   ├── globals.css          # Global styles and theme variables
│   └── sections/           # Page sections
│       ├── Hero.tsx
│       ├── YinYang.tsx
│       ├── Features.tsx
│       ├── Storytelling.tsx
│       ├── Testimonials.tsx
│       └── FinalCTA.tsx
├── components/
│   ├── CTAButton.tsx       # Reusable CTA button
│   ├── HonorMemoryYinYang.tsx  # Yin-Yang visual component
│   ├── ui/                 # shadcn/ui components
│   └── site/               # Site-wide components
│       ├── Nav.tsx
│       ├── Footer.tsx
│       └── ThemeToggle.tsx
└── lib/
    ├── copy.ts             # All editable copy
    └── utils.ts            # Utility functions
```

## Color Palette

- **Dark Moss Green** (`#606c38`) - Accent / balance
- **Pakistan Green** (`#283618`) - Text / grounding
- **Cornsilk** (`#fefae0`) - Background / light theme
- **Earth Yellow** (`#dda15e`) - Secondary / warmth
- **Tiger's Eye** (`#bc6c25`) - Primary CTA / energy

## Editing Content

All marketing copy is centralized in `src/lib/copy.ts` for easy editing.

## Dark Mode

Dark mode is automatically initialized based on user preference or localStorage. Toggle using the theme switcher in the navigation.

## License

MIT
