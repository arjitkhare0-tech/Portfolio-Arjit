# Arjit Khare - Portfolio Website

A modern, responsive portfolio website built with Next.js, showcasing projects and skills in AI, Data Science, and Full-Stack Development.

## Tech Stack

- **Frontend**: Next.js 16 (App Router)
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Language**: TypeScript
- **Deployment**: Vercel Ready

## Features

- Dark/Light theme toggle with system preference detection
- Fully responsive design (mobile, tablet, desktop)
- Smooth scrolling and animations
- Sticky navigation with mobile menu
- Project showcase with tech stack badges
- Skills section with categorized display
- Contact section with social links
- SEO optimized with proper metadata

## Project Structure

```
src/
  app/                    # Next.js app router
    globals.css          # Global styles
    layout.tsx           # Root layout with theme provider
    page.tsx             # Main page with all sections
  components/
    ui/                  # Reusable UI components
      navbar.tsx         # Navigation bar
      footer.tsx         # Footer
      theme-toggle.tsx   # Dark/light mode toggle
    sections/            # Page sections
      hero.tsx           # Hero section
      about.tsx          # About section
      skills.tsx         # Skills section
      projects.tsx       # Projects showcase
      experience.tsx     # Experience section
      contact.tsx        # Contact section
  lib/
    theme-provider.tsx   # Theme context and provider
  types/
    index.ts             # TypeScript type definitions
```

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd portfolio
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## Customization

### Updating Personal Information

Edit the following files to customize the portfolio:

1. **Personal Details**: Update in `src/app/layout.tsx` (metadata) and individual section components
2. **Projects**: Modify the `projects` array in `src/components/sections/projects.tsx`
3. **Skills**: Update the `skills` array in `src/components/sections/skills.tsx`
4. **Experience**: Modify the `experiences` array in `src/components/sections/experience.tsx`
5. **Contact**: Update social links in `src/components/sections/contact.tsx`

### Adding New Sections

1. Create a new component in `src/components/sections/`
2. Import and add it to `src/app/page.tsx`
3. Update the navigation in `src/components/ui/navbar.tsx`

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Connect your repository to [Vercel](https://vercel.com)
3. Deploy automatically

### Other Platforms

```bash
# Build for production
npm run build

# Start production server
npm run start
```

## Performance Features

- Next.js Image Optimization
- Tailwind CSS Purging
- Component-level code splitting
- Smooth animations with Framer Motion
- Responsive design with mobile-first approach

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

This project is open source and available under the [MIT License](LICENSE).
