# KOBAC Consulting Website

A responsive React and Vite website for KOBAC Consulting. The project presents the company's services, results, founder profile, contact details, working hours, location, and support channels. It also includes an English/Somali language switcher.

## Features

- Responsive desktop, tablet, and mobile layouts
- English and Somali language support
- Home, About, Services, Results, and Contact pages
- Consulting service and results sections
- Founder profile
- Contact form interface
- WhatsApp contact actions
- Working-hours display
- Embedded Google Maps location
- Mobile navigation menu

## Technology

- React 18
- React Router DOM 7
- Vite 6
- Lucide React
- CSS
- JavaScript

## Color Palette

The main application colors are defined in `src/styles/variables.css`.

| Purpose | CSS variable | Hex |
| --- | --- | --- |
| Primary navy | `--color-navy` | `#0B1F46` |
| Accent teal | `--color-teal` | `#009B83` |
| White | `--color-white` | `#FFFFFF` |
| Light background | `--color-light-grey` | `#F4F7FA` |
| Main text | `--color-text` | `#1E2A40` |
| Muted text | `--color-muted` | `#637083` |
| Borders | `--color-border` | `#DDE4ED` |
| Alternate navy | `--color-navy-light` | `#15346A` |

Typography uses Inter, with system sans-serif fallbacks.

## Project Structure

```text
Kobac/
├── public/
│   ├── Abdiaziiz Mohamed Ahmed.png
│   ├── Footer logo.png
│   ├── KOBAC Consulting Growth Logo.png
│   ├── KOBAC-light-logo.png
│   └── favicon.png
├── src/
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Footer.jsx
│   │   │   ├── Header.jsx
│   │   │   └── Layout.jsx
│   │   └── ui/
│   │       ├── Button.jsx
│   │       ├── CtaSection.jsx
│   │       ├── SectionTitle.jsx
│   │       ├── ServiceCard.jsx
│   │       └── StatCard.jsx
│   ├── context/
│   │   └── LanguageContext.jsx
│   ├── data/
│   │   ├── content.js
│   │   └── siteConfig.js
│   ├── pages/
│   │   ├── About.jsx
│   │   ├── Contact.jsx
│   │   ├── Home.jsx
│   │   ├── Results.jsx
│   │   └── Services.jsx
│   ├── styles/
│   │   ├── About.css
│   │   ├── Button.css
│   │   ├── Contact.css
│   │   ├── Footer.css
│   │   ├── Header.css
│   │   ├── Home.css
│   │   ├── Layout.css
│   │   ├── Results.css
│   │   ├── Services.css
│   │   ├── global.css
│   │   └── variables.css
│   ├── App.jsx
│   └── main.jsx
├── .gitignore
├── index.html
├── package-lock.json
├── package.json
├── vite.config.js
└── README.md
```

## Getting Started

Requirements: Node.js and npm.

```bash
npm install
npm run dev
```

The Vite development server prints the local URL, typically `http://localhost:5173`.

## Available Commands

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build in `dist/` |
| `npm run preview` | Preview the production build locally |

## Configuration

Update shared contact and business information in `src/data/siteConfig.js`, including:

- Phone and WhatsApp numbers
- Email address
- Address
- Map coordinates
- Working hours

Page copy and English/Somali translations are maintained in `src/data/content.js`.

## Location

The configured location is Bellville, Cape Town, South Africa. The Contact page embeds the Google Maps location using the configured map coordinates.

## Deployment

Run `npm run build` and deploy the generated `dist/` directory to a static hosting provider such as GitHub Pages, Netlify, or Vercel.

## Repository

https://github.com/mohameddahir57/kobac-Consulting
