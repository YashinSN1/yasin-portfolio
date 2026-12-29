# Yasin Portfolio

A clean, mobile-first one-page portfolio built with plain HTML, CSS, and JavaScript. No frameworks, no build step.

## Structure

```text
├── index.html          # Main page + SEO & JSON-LD metadata
├── css/
│   ├── base.css        # Variables, navbar, ambient background, buttons
│   ├── sections.css    # Hero, projects, services, process, FAQ, about, contact, footer
│   └── modal.css       # Project details dialog
├── js/
│   ├── config.js       # Name, headline, contact links, skills
│   ├── projects.js     # Project cards & modal content
│   └── app.js          # DOM rendering, modal, filters, FAQ, copy email
├── assets/projects/    # Demo preview images
├── robots.txt
├── sitemap.xml
└── llms.txt
```

## Quick Setup

1. Edit `js/config.js` to add your WhatsApp URL, email, GitHub URL, or update skills.
2. Replace demo images in `assets/projects/` and update entries in `js/projects.js`.
3. Update the placeholder domain inside `sitemap.xml` once hosted.
4. Deploy directly to GitHub Pages, Netlify, Vercel, or Cloudflare Pages.
