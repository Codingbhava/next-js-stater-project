# Next.js UI Component Library 🎨

A comprehensive Next.js starter project with **37+ pre-built UI components** using shadcn/ui, TypeScript, and Tailwind CSS. Perfect for rapidly building beautiful, accessible web applications.

## ✨ Features

- 🎯 **37+ UI Components** - Fully styled and ready to use
- ⚡ **TypeScript** - Type-safe development experience
- 🎨 **Tailwind CSS v4** - Utility-first styling
- ♿ **Accessible** - Built on Radix UI primitives
- 🌙 **Dark Mode** - Built-in theme support
- 📱 **Responsive** - Mobile-first design
- 🚀 **Next.js 15** - Latest features and optimizations

## 🧩 Included Components

### Form Elements
- Button (6 variants, 4 sizes)
- Input
- Textarea
- Label
- Select
- Checkbox
- Radio Group
- Switch
- Slider
- Form

### Feedback & Overlays
- Alert
- Dialog
- Sheet
- Tooltip
- Popover
- Hover Card
- Progress
- Skeleton
- Sonner (Toast notifications)

### Navigation
- Navigation Menu
- Breadcrumb
- Tabs
- Menubar
- Context Menu
- Dropdown Menu
- Command

### Data Display
- Card
- Table
- Avatar
- Badge
- Separator
- Accordion
- Collapsible
- Scroll Area

### Advanced
- Calendar
- Carousel
- Pagination

## 🚀 Getting Started

### Installation

```bash
# Clone or use this project
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see your application.

### Project Structure

```
tesseract/
├── src/
│   ├── app/
│   │   ├── page.tsx           # Home page
│   │   ├── components/        # Component showcase
│   │   └── examples/          # Example applications
│   ├── components/
│   │   └── ui/                # 37+ shadcn/ui components
│   └── lib/
│       └── utils.ts           # Utility functions
├── components.json            # shadcn/ui configuration
└── tailwind.config.ts         # Tailwind configuration
```

## 📖 Usage

### Using Components

All components are in `src/components/ui/`. Import and use them in your pages:

```tsx
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export default function Page() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Welcome</CardTitle>
        <CardDescription>Get started with your project</CardDescription>
      </CardHeader>
      <CardContent>
        <Button>Click me</Button>
      </CardContent>
    </Card>
  )
}
```

### Adding More Components

This project uses [shadcn/ui](https://ui.shadcn.com). To add more components:

```bash
npx shadcn@latest add [component-name]
```

Example:
```bash
npx shadcn@latest add drawer
```

## 📄 Pages

- **/** - Landing page with feature overview
- **/components** - Interactive showcase of all components
- **/examples** - Real-world examples:
  - Contact Form
  - Dashboard
  - Settings Page

## 🎨 Customization

### Theming

Edit `src/app/globals.css` to customize colors:

```css
@layer base {
  :root {
    --background: 0 0% 100%;
    --foreground: 222.2 84% 4.9%;
    /* ... more variables */
  }
}
```

### Tailwind Configuration

Modify `tailwind.config.ts` for custom styles:

```ts
const config: Config = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      // Add your customizations
    },
  },
}
```

## 🛠️ Available Scripts

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run start    # Start production server
npm run lint     # Run ESLint
```

## 📦 Dependencies

### Core
- Next.js 15
- React 19
- TypeScript 5

### UI Components
- @radix-ui/* - Accessible UI primitives
- shadcn/ui - Component library
- Tailwind CSS v4 - Styling
- lucide-react - Icons
- date-fns - Date utilities

## 🤝 Contributing

Feel free to customize this project for your needs! Add new components, modify existing ones, or create new example pages.

## 📚 Learn More

- [Next.js Documentation](https://nextjs.org/docs)
- [shadcn/ui Documentation](https://ui.shadcn.com)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [Radix UI Documentation](https://www.radix-ui.com/docs/primitives)

## 🚀 Deployment

### Vercel (Recommended)

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new)

### Other Platforms

This is a standard Next.js app and can be deployed to:
- Netlify
- AWS Amplify
- Railway
- Digital Ocean
- Any platform supporting Node.js

## 📝 License

MIT License - feel free to use this project for personal or commercial purposes.

---

Built with ❤️ using [Next.js](https://nextjs.org), [shadcn/ui](https://ui.shadcn.com), and [Tailwind CSS](https://tailwindcss.com)

