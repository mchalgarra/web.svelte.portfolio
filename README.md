# Portfolio Website

A modern, responsive portfolio website built with SvelteKit, showcasing my work, skills, and experience.

## 🚀 Tech Stack

- **Framework**: [SvelteKit](https://kit.svelte.dev/) with Svelte 5
- **Language**: TypeScript
- **Styling**: Tailwind CSS + SCSS
- **Build Tool**: Vite
- **Package Manager**: pnpm
- **Testing**: Playwright (E2E) + Vitest (Unit)
- **Deployment**: Docker + Google Cloud Run

## 📋 Features

- **Responsive Design**: Fully responsive layout that works on all devices
- **Interactive Animations**: Smooth scroll effects and interactive Memphis-style design elements
- **Sections**:
  - Home/Hero section
  - Company logos showcase
  - Expertise overview
  - Work portfolio
  - Main skills
  - Professional experiences
  - Contact information
  - Resume download

## 🛠️ Development

### Prerequisites

- Node.js 22+
- pnpm (enabled via corepack)

### Installation

```bash
# Install dependencies
pnpm install
```

### Development Server

```bash
# Start the development server
pnpm dev
```

The site will be available at `http://localhost:5173`

### Building

```bash
# Build for production
pnpm build

# Preview production build
pnpm preview
```

### Testing

```bash
# Run all tests
pnpm test

# Run integration tests only
pnpm test:integration

# Run unit tests only
pnpm test:unit
```

### Code Quality

```bash
# Type checking
pnpm check

# Linting
pnpm lint

# Format code
pnpm format
```

## 🐳 Docker

Build and run the application using Docker:

```bash
# Build the Docker image
docker build -t portfolio .

# Run the container
docker run -p 3000:3000 portfolio
```

## ☁️ Deployment

The project is configured for deployment to Google Cloud Run. Use the provided deployment script:

```bash
# Deploy to Google Cloud Run
./deploy.sh
```

The deployment script:

1. Builds a Docker image
2. Pushes it to Google Artifact Registry
3. Deploys to Cloud Run

## SEO and canonical domain

The canonical public URL is `https://mchalgarra.com/`. The homepage declares it in its server-rendered head, and `static/robots.txt` and `static/sitemap.xml` provide crawl discovery. The server hook redirects requests for `www.mchalgarra.com` that reach SvelteKit to the HTTPS apex with a permanent 308, preserving the path and query string.

Cloud Run or an upstream proxy may serve redirects before the application is reached. Static assets can also bypass SvelteKit hooks. To canonicalize every URL in one hop, configure the edge (for example, a Google Cloud external Application Load Balancer) to permanently redirect HTTP and the WWW host to the HTTPS apex. Do not set a redirect for the HTTPS apex itself. No DNS or Cloud Run infrastructure change is performed by this code.

After deployment, verify:

```bash
curl -I https://mchalgarra.com/
# 200
curl -I https://www.mchalgarra.com/
# 308 (or 301 at the edge), Location: https://mchalgarra.com/
curl -I https://mchalgarra.com/robots.txt
# 200
curl -I https://mchalgarra.com/sitemap.xml
# 200
curl -fsS https://mchalgarra.com/ | grep -o 'rel="canonical"[^>]*'
```

Submit `https://mchalgarra.com/sitemap.xml` in Google Search Console and inspect the HTTPS apex URL before requesting indexing.

## 📁 Project Structure

```
src/
├── lib/
│   ├── components/     # Reusable Svelte components
│   ├── constants/      # Application constants
│   ├── functions/      # Utility functions
│   ├── interfaces/     # TypeScript interfaces
│   └── styles/         # Global styles and variables
└── routes/
    └── (home)/         # Main page route
        ├── +page.svelte
        └── components/ # Page-specific components
```

## 📝 License

This project is private and proprietary.
