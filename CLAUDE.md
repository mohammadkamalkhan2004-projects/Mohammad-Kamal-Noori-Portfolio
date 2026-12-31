# About the owner

I am a full-stack developer and IT professional who builds complete, working software for real clients in Afghanistan, from design spec to tested, deployable product. I have successfully delivered and contributed to:

1. **Gharnata Kabul website** (Dec 2026): a trilingual (English, Dari, Pashto with right-to-left) company website with an admin dashboard for Gharnata Construction and Engineering Consulting, the Kabul office of Gharnata Consultant Engineers. Stack: Next.js 16, React 19, TypeScript, Payload CMS 3, PostgreSQL 17, Tailwind CSS 4, next-intl, Zod, Vitest, Playwright, Docker, GitHub Codespaces.
2. **Wazir Store** (Nov 2026): an offline store management system for a wholesale and retail store (sales, receipts, batches with expiry dates, inventory, purchases, expenses, reports, user roles, backups) built twice with shared business logic: a Windows desktop app (Electron, React, TypeScript, SQLite) and a multi-user web app (Node.js, Express, React, SQLite).
3. **SSEOA website** (Shining Star Educational Organization of Afghanistan, https://sseoa.af/): as IT Professional for website development and administration, I contributed to the move to a more dynamic, responsive website for this national education NGO: structure, layouts and navigation, programmes and success stories, reports and publications with downloads, and an interactive map of its operational locations. Stack: HTML, CSS, Bootstrap, PHP, cPanel.
4. **Islamic education book for children** (volunteer, Apr to Jun 2026, part time): for ASAS Training & Educational Organization (ATEO) in Kabul, I designed and developed the first stage of the children's series "Knowledge and Goodness" (مجموعهٔ دانایی و نیکی): Quran, Sunnah duas, foundations of faith, etiquette, fiqh and Seerah, more than 95 pages, colour-coded sections and a fixed lesson template, Dari RTL typesetting with Arabic verses. Tools: CorelDRAW, Adobe InDesign, Adobe Photoshop, Wondershare PDF. Completed in two months and printed by ATEO (first print run 1,000 copies) for its students and beneficiaries.

How I like to work: write a design spec first, then a plan, then build in small tested commits. Real business rules, no fake buttons or placeholder logic. Security checked on the server. Clear, simple docs for non-technical clients (step-by-step setup, Windows-friendly). Software my clients can run themselves.

The full background is in `docs/about-me-for-claude.md`.

# This repository

My portfolio website: static HTML, CSS and JavaScript, no build step, published with GitHub Pages from the repository root.
- Keep it dependency-free. Colours and type scale are CSS variables at the top of `assets/style.css`.
- Screenshots in `assets/img/` are 1600×1000 WebP, taken from the real running apps.
- Page sections, in order: hero, About, Featured projects, How I work, Experience and education, Skills, Contact, footer. Icons are inline SVG symbols in the sprite at the top of `index.html`.
- When I deliver a new project, copy one `<article class="project">` in `index.html` (add `project-flip` to alternate the image side), and update the About section in `README.md` and `docs/about-me-for-claude.md`.
- Only use facts from my CV (`Mohammad Kamal Noori CV Dec 2026.pdf`) or that I give you; never invent experience or results.
- Test at 320, 390, 768, 1024 and 1440 px wide: no horizontal scroll, no console errors, menu, tabs and copy button working.
