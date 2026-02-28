# NTJ (Northline Journal)

NTJ is a modern multi-page blog website built with plain HTML, CSS, and JavaScript.

The project includes:
- Homepage with dynamic posts, search, category filters, and load-more behavior
- Dedicated About and Contact pages
- Animated brand logo and marquee-style breaking news strip
- Background video and intro video popup modal
- Footer WhatsApp contact button
- Responsive layout for desktop, tablet, and mobile

## Tech Stack

- HTML5
- CSS3
- Vanilla JavaScript (no framework)

## Project Structure

```
.
|- index.html
|- about.html
|- contact.html
|- vercel.json
|- README.md
`- assets/
   |- css/main.css
   |- js/main.js
   |- images/
   `- videos/video.mp4
```

## Key Features

### Home Page
- Hero section and featured article
- Dynamic blog cards rendered from JavaScript data
- Search by title/excerpt/author
- Category filter buttons
- Load more posts button

### About Page
- Mission and editorial process sections
- Values and team blocks
- CTA section linked to Contact page

### Contact Page
- Contact form with client-side validation
- Contact information cards
- FAQ/support sections

### Shared UI/UX
- Sticky responsive navigation with mobile toggle
- Breaking News ticker below header
- Animated logo treatment
- Background video with readability overlay
- Intro video popup modal (open on first load in session, close via button/backdrop/Esc)
- Footer WhatsApp quick action button

## Local Development

Open directly:
- Double-click `index.html`

Or run a local server:

### Python
```bash
python -m http.server 5500
```
Then open `http://localhost:5500`

## Deploy on Vercel

This repo already includes `vercel.json` for static deployment, clean routes, and caching headers.

### Option 1: Vercel Dashboard
1. Push this repository to GitHub.
2. In Vercel, click **New Project**.
3. Import this GitHub repo.
4. Keep default static settings and deploy.

### Option 2: Vercel CLI
```bash
npm i -g vercel
vercel
vercel --prod
```

## Routes

With current Vercel config, these routes are available:
- `/`
- `/about`
- `/contact`

## Notes

- Assets are local and served statically.
- JavaScript is written defensively to run safely on all pages.
- Video popup uses session storage so it shows once per browser session.

## Author

Rashid Zada
