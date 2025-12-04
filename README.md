# Morrow - Beyond Dreams

A modern, sleek website for Morrow, a company pioneering AI-enabled pillows that record dreams and generate psychoanalytic identity reports. Inspired by the minimalist aesthetic of [augen.pro](https://augen.pro).

## 🌙 Features

- **Modern Design**: Minimalist, futuristic aesthetic following [augen.pro](https://augen.pro)'s design language
- **Multi-Page Structure**: Dedicated pages for Product, Technology, Programs, Updates, and Contact
- **Numbered Navigation**: Clean numbered navigation system (01-05) with hover effects and underlines
- **Floating Navigation Bar**: Smooth floating header that appears on scroll with backdrop blur
- **Scroll Animations**: Intersection Observer-based fade-in animations for sections and cards
- **Interactive Cards**: Hover effects with subtle lifts, glows, and gradient borders
- **Magnetic Buttons**: Scale and transform effects on button interactions
- **Floating Elements**: Gentle floating animations on product visuals
- **Scroll to Top**: Floating button that appears after scrolling down
- **Responsive Layout**: Fully responsive design that works on all devices
- **Accessible**: Built with accessibility best practices (ARIA labels, keyboard navigation)
- **Type-Safe**: Built with TypeScript for better code quality
- **Fast Performance**: Optimized with Next.js 14 App Router

## 🚀 Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: TailwindCSS
- **Font**: Inter (Google Fonts)

## 📦 Installation

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

## 🏗️ Project Structure

```
Morrow/
├── app/
│   ├── layout.tsx           # Root layout
│   ├── page.tsx             # Homepage
│   ├── globals.css          # Global styles
│   ├── product/
│   │   └── page.tsx         # Morrow Pillow product page
│   ├── technology/
│   │   └── page.tsx         # Technology & science page
│   ├── programs/
│   │   └── page.tsx         # Beta testing & partnerships
│   ├── updates/
│   │   └── page.tsx         # Company updates & news
│   └── contact/
│       └── page.tsx         # Contact page with form
├── components/
│   ├── Navigation.tsx       # Floating header with numbered nav
│   ├── Hero.tsx             # Hero section with animations
│   ├── Footer.tsx           # Footer with links
│   └── ScrollToTop.tsx      # Scroll to top button
├── hooks/
│   └── useScrollAnimation.ts # Custom scroll animation hook
└── public/                  # Static assets
```

## 📄 Pages

1. **Home (`/`)**: Overview with mission, product preview, and key features
2. **Product (`/product`)**: Detailed Morrow Pillow information, features, and specifications
3. **Technology (`/technology`)**: Deep dive into the science and AI behind dream recording
4. **Programs (`/programs`)**: Beta testing, research partnerships, and developer programs
5. **Updates (`/updates`)**: Timeline of company progress and news
6. **Contact (`/contact`)**: Contact form and company information

## 🎨 Design Philosophy

The website follows the minimalist, futuristic design aesthetic of [augen.pro](https://augen.pro), featuring:

- **Dark theme** (pure black #000000) with subtle gradients
- **Numbered navigation** system (01 Product, 02 Technology, etc.)
- **Clean typography** with generous spacing and hierarchy
- **Smooth transitions** and hover effects throughout
- **Grid-based layouts** for consistency
- **Purple/blue accents** for brand identity
- **Glassmorphism** effects with backdrop blur
- **Large typography** for headings with gradient text
- **Minimalist icons** and emoji usage
- **Sectioned layouts** with clear visual hierarchy

### ✨ Interactive Effects

- **Floating Navigation**: Header transitions to a floating bar on scroll with blur and shadow
- **Scroll Animations**: Content fades in as you scroll using Intersection Observer
- **Card Hover Effects**: Cards lift up with gradient borders on hover
- **Magnetic Buttons**: Buttons scale up on hover and down on click
- **Link Underlines**: Smooth animated underlines on text links
- **Gentle Float**: Product visuals float up and down continuously
- **Parallax Elements**: Smooth transitions with cubic-bezier easing
- **Scroll to Top**: Floating button appears after scrolling 300px

## 🛠️ Customization

### Colors
Modify the gradient and accent colors in `tailwind.config.ts` and `globals.css`.

### Content
Edit component files in the `components/` directory to update text, features, and sections.

### Animations
Adjust animation timing and effects in `tailwind.config.ts` under the `animation` and `keyframes` sections.

## 📝 Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## 🌐 Deployment

Deploy easily to Vercel:

```bash
vercel
```

Or build and deploy to your preferred hosting platform:

```bash
npm run build
npm run start
```

## 📄 License

This project is created for educational purposes.

---

Built with ❤️ for the future of dream analysis and self-discovery.

