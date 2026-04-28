# PML Properties — Landing Page

A production-grade React landing page for PML Properties, Ibadan's premier real estate firm.

## Stack
- **React 18** + **Vite**
- **CSS Modules** (per-component stylesheets)
- **Font Awesome 6** (via CDN in index.html)
- **Google Fonts**: Cormorant Garamond + DM Sans

## Project Structure

```
src/
├── data/
│   └── brandData.js          # All brand content (edit here)
├── components/
│   ├── Navbar.jsx / .css
│   ├── Hero.jsx / .css
│   ├── About.jsx / .css
│   ├── Services.jsx / .css
│   ├── Listings.jsx / .css
│   ├── Testimonials.jsx / .css
│   ├── CTABanner.jsx / .css
│   ├── Contact.jsx / .css
│   ├── Footer.jsx / .css
│   └── WhatsAppFloat.jsx / .css
├── App.jsx
├── main.jsx
└── index.css                 # Global styles + utilities
```

## Getting Started

```bash
npm install
npm run dev
```

Then open http://localhost:5173

## Customisation

All content lives in `src/data/brandData.js`. Update phone numbers, listings, testimonials, and social links there without touching component files.

To swap listing images, replace the Unsplash URLs in `listings[].image` with your own hosted images.
