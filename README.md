<div align="center">

# Mohd Saddam — Developer Portfolio

**A fast, responsive, data-driven personal portfolio built with vanilla HTML, CSS and JavaScript.**

[![Live Site](https://img.shields.io/badge/Live-heymohdsaddam.github.io-14b8a6?style=for-the-badge&logo=githubpages&logoColor=white)](https://heymohdsaddam.github.io)
[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)](#tech-stack)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)](#tech-stack)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)](#tech-stack)
[![GitHub Pages](https://img.shields.io/badge/Hosted%20on-GitHub%20Pages-222?style=flat-square&logo=github&logoColor=white)](https://pages.github.com/)


</div>

---

## Overview

This repository contains the source for my personal portfolio, which presents my background, projects, skills and education as a Java / full-stack developer. It is a dependency-free static site: no framework, no bundler and no build step. Open `index.html` and it runs.

All content (profile, skills, projects, education) lives in a single JavaScript data file. The UI renders from that file, so updating the site means editing one place.

## Features

- **Data-driven content.** `assets/js/data.js` is the single source of truth. Projects, skills and education are rendered from it at load time.
- **Responsive layout.** Mobile-first design with a bento-grid project showcase and a floating section navigation.
- **Scroll-spy navigation.** The active section is highlighted as you scroll, with smooth-scroll anchors.
- **Motion with restraint.** Scroll-reveal animations (`IntersectionObserver`), hero parallax and animated background blobs. Reduced-motion preferences are respected in the stylesheet.
- **Liquid Glass controls.** Floating navigation and functional controls use a directional glass rim, generated SVG displacement maps, and frosted fallbacks; reading surfaces remain opaque. System light/dark and reduced-transparency preferences are supported.
- **Project showcase.** Featured projects with tech tags, live-demo and source links.
- **Downloadable CV.** The resume PDF is served directly from the site.
- **Touch-aware.** Detects touch devices and adapts hover-dependent interactions.
- **Lightweight.** No runtime dependencies. The only external request is the Inter web font from Google Fonts.

## Sections

| Section | Description |
| --- | --- |
| **Hero** | Introduction, availability status, key stats, CV download |
| **Work** | Featured projects with stack, features and links |
| **Skills** | Grouped skill board: languages, Java ecosystem, web, backend, databases, DevOps, AI, tools |
| **Education** | MCA, BCA and school-level academic record |
| **Contact** | Email, phone and social links |

## Featured Projects

| Project | Stack | Links |
| --- | --- | --- |
| **Valexia** — data-driven technical interview platform with real-time collaborative coding, video calls, analytics and anti-cheat workflows | React, Node.js, Express, MongoDB, Socket.IO, Clerk, Stream SDK, Judge0 | [Repo](https://github.com/heymohdsaddam/Valexia) · [Live](https://valexia.onrender.com) |
| **StayNest** — Airbnb-style accommodation platform with auth, listings, image uploads and reviews | Node.js, Express, MongoDB Atlas, Cloudinary, Render | [Repo](https://github.com/heymohdsaddam/airbnb-clone) · [Live](https://staynest-qfkg.onrender.com/) |
| **CyGuard** — cyber security management backend for policies, vulnerability tracking and compliance | Node.js, Express, MongoDB | [Repo](https://github.com/heymohdsaddam/Cyber-Security-Management-System) |

## Tech Stack

- **Markup:** semantic HTML5
- **Styling:** modern CSS (custom properties, grid, flexbox, `backdrop-filter`, media queries) in `assets/css/style.css`
- **Scripting:** vanilla ES6+ JavaScript (DOM APIs, `IntersectionObserver`, canvas-generated SVG displacement maps) in `assets/js/main.js`
- **Typography:** [Inter](https://fonts.google.com/specimen/Inter) via Google Fonts
- **Hosting:** GitHub Pages

## Project Structure

```text
.
├── index.html                # Single-page entry point
├── assets/
│   ├── css/
│   │   ├── base.css          # Reset, tokens, shared primitives
│   │   └── v3.css            # Layout, sections and component styles
│   ├── js/
│   │   ├── data.js           # Profile, skills, projects, education (edit this)
│   │   ├── main.js           # Rendering, scroll-spy, reveal and parallax logic
│   │   ├── components.js     # Reusable UI helpers (project modal, filters, theme toggle)
│   │   └── forms.js          # Contact-form validation (Formspree-ready, not wired in by default)
│   ├── img/                  # Profile photo and project thumbnails
│   └── Mohd_Saddam_CV.pdf    # Downloadable resume
├── docs/
│   └── preview.png           # README screenshot
└── README.md
```

## Getting Started

No installation is needed.

```bash
# 1. Clone the repository
git clone https://github.com/heymohdsaddam/heymohdsaddam.github.io.git
cd heymohdsaddam.github.io

# 2. Open directly in a browser...
open index.html            # macOS  (use xdg-open on Linux, start on Windows)

# ...or serve it locally (recommended)
python -m http.server 8000
# then visit http://localhost:8000
```

## Customization

Everything displayed on the page is defined in [`assets/js/data.js`](assets/js/data.js) inside the `PROFILE` object:

```js
const PROFILE = {
  name: "Your Name",
  role: "Java Developer • Full-Stack Developer",
  email: "you@example.com",
  links: { github: "...", linkedin: "..." },
  education: [ /* ... */ ],
  skills:    { languages: [], java: [], web: [], /* ... */ },
  projects: [
    {
      title: "Project Title",
      slug: "project-slug",
      category: "fullstack",
      description: "One-line summary",
      tech: ["React.js", "Node.js"],
      links: { repo: "https://github.com/...", live: "https://..." },
      thumb: "assets/img/project-thumb.png",
      features: ["Feature one", "Feature two"],
    },
  ],
};
```

To add a project, append an entry to `projects` and drop its thumbnail into `assets/img/`. To replace the resume, overwrite `assets/Mohd_Saddam_CV.pdf`.

Static copy in the hero and contact sections (headline, availability badge, contact details) lives in `index.html`.

## Deployment

The site is deployed with **GitHub Pages**:

1. Push the repository to GitHub (a repo named `<username>.github.io` publishes at the root URL).
2. Go to **Settings → Pages**.
3. Set **Source** to *Deploy from a branch* and choose `main` / `(root)`.
4. The site goes live at `https://<username>.github.io` within a minute or two.

Any static host (Netlify, Vercel, Cloudflare Pages) also works, with no build command and the repository root as the publish directory.

## About Me

MCA graduate from **Jamia Millia Islamia (2026, CGPA 8.58)** focused on Java backend development: Spring Boot, REST APIs, JPA/Hibernate, Spring Security (JWT, OAuth2), microservices, Kafka, Docker and CI/CD, with a full-stack MERN background. I'm currently open to **Software Development Engineer** opportunities.

## Contact

- **Email:** [heymohdsaddam@gmail.com](mailto:heymohdsaddam@gmail.com)
- **LinkedIn:** [linkedin.com/in/heymohdsaddam](https://www.linkedin.com/in/heymohdsaddam/)
- **GitHub:** [github.com/heymohdsaddam](https://github.com/heymohdsaddam)

## License

© 2026 Mohd Saddam. All rights reserved. The source is available for viewing and reference. Please do not copy the design, content, photographs or resume without permission.
