# SortThatRent Landing Page

Modern landing page for SortThatRent - a rent collection platform for landlords in Kenya.

## Features

- Responsive design with mobile-first approach
- GSAP-powered scroll animations
- Interactive product demos
- Legal pages (Privacy Policy, Terms of Service)
- Tailwind CSS styling with custom brand colors

## Tech Stack

- Next.js 15.2.4
- React 19
- TypeScript
- Tailwind CSS 4
- GSAP (animations)
- Plus Jakarta Sans (typography)

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

Open [http://localhost:3000](http://localhost:3000) to view the landing page.

## Project Structure

```
landing-page-next/
├── public/              # Static assets (images, fonts, logos)
├── src/
│   ├── app/            # Next.js app directory
│   │   ├── layout.tsx  # Root layout
│   │   ├── page.tsx    # Home page
│   │   ├── privacy/    # Privacy Policy page
│   │   └── terms/      # Terms of Service page
│   ├── components/     # React components
│   └── data/          # Static data and content
├── .github/           # GitHub workflows
└── render.yaml        # Render deployment configuration
```

## Deployment

### Render

This project is configured for automatic deployment to Render:

1. Connect your GitHub repository to Render
2. Use the `render.yaml` configuration file
3. Set environment variables if needed
4. Deployments are triggered automatically on push to `main` branch

### GitHub Actions

The GitHub Actions workflow (`.github/workflows/deploy.yml`) automatically deploys to Render when you push to the `main` branch.

**Required GitHub Secrets:**
- `RENDER_SERVICE_ID` - Your Render service ID (found in Render dashboard)
- `RENDER_API_KEY` - Your Render API key (found in Render account settings)

## Brand Colors

- Primary Dark: `#163300` (Dark Forest Green)
- Primary Light: `#9FE870` (Lime Green)
- Text: `#0E0F0C` (Near Black)
- Muted Text: `#454745` (Dark Gray)
- Background: `#FFFFFF` (White)
- Tint Background: `#E2F6D5` (Light Green)

## License

Proprietary - All rights reserved
