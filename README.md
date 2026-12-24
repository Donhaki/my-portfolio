# Haki — Portfolio

A clean, responsive personal portfolio website for **Haki**, a web and Discord developer.  
Built as a static site (HTML/CSS/JS) so it's fast, easy to customize, and ready to deploy on GitHub Pages.

## Preview

![Portfolio preview](assets/images/preview.svg)

## Features

- **Responsive design** — works on desktop, tablet, and mobile
- **Dark theme** — consistent glassmorphic dark styling with a periwinkle accent
- **Single-page layout** — smooth scrolling navigation with active section highlighting
- **Project gallery** — browse projects with Previous/Next buttons, dots, keyboard arrows, and swipe
- **Easy to customize** — colors, content, projects, and links are simple to change
- **No build step** — pure HTML, CSS, and JavaScript
- **GitHub Pages ready**

## Sections

- **Hero** — intro, role, call-to-action, social links
- **About** — short bio and values
- **Services** — Web Development, Discord Development, Careful Execution
- **Skills** — tech stack pills (editable)
- **Tools** — tools you use (editable)
- **Projects** — interactive gallery of project cards with links and tech tags (editable)
- **Contact** — contact details + mailto form

## Tech Stack

- HTML5
- CSS3 (custom properties / variables)
- Vanilla JavaScript
- [Bootstrap Icons](https://icons.getbootstrap.com/) (CDN)
- [Google Fonts](https://fonts.google.com/) — Outfit & Space Grotesk

## Project Structure

```text
.
├── index.html
├── README.md
└── assets/
    ├── css/
    │   └── style.css
    ├── js/
    │   └── script.js
    └── images/
        ├── avatar.svg
        ├── favicon.svg
        ├── hero-visual.jpg
        ├── mod-mail-project.png
        └── preview.svg
```

## Getting Started

### Run locally

Because this is a static site, you can just open `index.html` in your browser.

For a better local experience (recommended), run a small static server:

```bash
# Python
python -m http.server 5500

# Node (if you have npx)
npx serve .
```

Then open `http://localhost:5500`.

## Customize It

### 1. Personal info
Edit `index.html` and update:
- Name/role text
- About section bio
- Social links (GitHub, Discord, email)
- Contact details
- Project cards (title, description, stack, links)

Look for `<!-- UPDATE: ... -->` comments in `index.html` for the main spots to change.

### 2. Colors / theme
Edit the variables at the top of `assets/css/style.css`:

```css
:root {
  --primary: #8f86d8;   /* muted periwinkle accent */
  --accent: #8f86d8;
  --bg: #111216;        /* dark grey */
  --bg-elev: #181a20;
}
```

Change these to your preferred palette and the whole site updates.

### 3. Projects
In `index.html`, each project is a `<article class="project-card">` slide inside `#galleryTrack`.  
Add or remove slides (and update each slide's `aria-label` like `"1 of 2: ..."`), then update:
- project name
- description
- tech tags
- demo/source links
- banner style/image

Tip: you can replace the flat-colour banner with a real screenshot:

```html
<div class="project-banner">
  <img src="assets/images/your-project.png" alt="Project screenshot" />
</div>
```

### 4. Skills & tools
Add/remove items in the Skills and Tools sections in `index.html`.

### 5. Hero visual / avatar / favicon
Replace:
- `assets/images/hero-visual.jpg` with a hero image that fits the dark theme
- `assets/images/avatar.svg` with your photo or logo
- `assets/images/favicon.svg` with your favicon

### 6. Contact form
The default form opens a prefilled Gmail compose window (works without a backend).

To use Formspree:
1. Create a form at [Formspree](https://formspree.io/)
2. Replace the form tag in `index.html`:

```html
<form class="contact-form" action="https://formspree.io/f/YOUR_ID" method="POST">
```

3. Remove/disable the mailto handler in `assets/js/script.js` if you prefer native form submission.

## Deploy to GitHub Pages

1. Push this folder to a GitHub repository.
2. In your repo, go to **Settings > Pages**.
3. Under **Source**, select `Deploy from a branch`.
4. Choose `main` (or your default branch) and `/ (root)`.
5. Save — your site will be published.


## License

This project is open for personal use and customization.  
If you publish your own version, update the content and branding to make it yours.
