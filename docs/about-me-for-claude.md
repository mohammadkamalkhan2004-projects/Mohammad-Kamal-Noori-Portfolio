# My projects: background for Claude

## SHORT VERSION (paste into Claude's "personal preferences" / profile box)

I am a full-stack developer and IT professional who builds complete, working software for real clients in Afghanistan, from design spec to tested, deployable product. I have successfully delivered and contributed to:

1. **Gharnata Kabul website** (Dec 2026): a trilingual (English, Dari, Pashto with right-to-left) company website with an admin dashboard for Gharnata Construction and Engineering Consulting, the Kabul office of Gharnata Consultant Engineers. Stack: Next.js 16, React 19, TypeScript, Payload CMS 3, PostgreSQL 17, Tailwind CSS 4, next-intl, Zod, Vitest, Playwright, Docker, GitHub Codespaces.
2. **Wazir Store** (Nov 2026): an offline store management system for a wholesale and retail store (sales, receipts, batches with expiry dates, inventory, purchases, expenses, reports, user roles, backups) built twice with shared business logic: a Windows desktop app (Electron, React, TypeScript, SQLite) and a multi-user web app (Node.js, Express, React, SQLite).
3. **SSEOA website** (Shining Star Educational Organization of Afghanistan, https://sseoa.af/): as IT Professional for website development and administration, I contributed to the move to a more dynamic, responsive website for this national education NGO: structure, layouts and navigation, programmes and success stories, reports and publications with downloads, and an interactive map of its operational locations. Stack: HTML, CSS, Bootstrap, PHP, cPanel.
4. **Islamic education book for children** (volunteer, Apr to Jun 2026, part time): for ASAS Training & Educational Organization (ATEO) in Kabul, I designed and developed the first stage of the children's series "Knowledge and Goodness" (مجموعهٔ دانایی و نیکی): Quran, Sunnah duas, foundations of faith, etiquette, fiqh and Seerah, more than 95 pages, colour-coded sections and a fixed lesson template, Dari RTL typesetting with Arabic verses. Tools: CorelDRAW, Adobe InDesign, Adobe Photoshop, Wondershare PDF. Completed in two months and printed by ATEO (first print run 1,000 copies) for its students and beneficiaries.

How I like to work: write a design spec first, then a plan, then build in small tested commits. Real business rules, no fake buttons or placeholder logic. Security checked on the server. Clear, simple docs for non-technical clients (step-by-step setup, Windows-friendly). Software my clients can run themselves.

---

## FULL VERSION (for a Claude Project's knowledge, or a file Claude can read)

### About me
- Full-stack developer. I take projects from the first conversation with the client to a finished, documented, tested product.
- My clients are businesses in Afghanistan. Their staff often have basic computer skills, so I make software simple to use and simple to install, and I write guides in plain language.
- I work with Claude Code. My usual process: brainstorm, write a design spec (goals, non-goals, anti-goals, approaches considered), write an implementation plan, build in small commits with tests, then write the documentation.
- GitHub: organization `mohammadkamalkhan2004-projects`.

---

### Project 1: Gharnata Kabul office website
**Repository:** `mohammadkamalkhan2004-projects/gharnata-kabul-website` (private)
**Built:** 15–16 December 2026
**Client:** Gharnata Construction and Engineering Consulting (an international construction and engineering company), the Afghanistan (Kabul) office of Gharnata Consultant Engineers (GCE), an engineering firm founded in Doha in 2011 with sister offices abroad.

**Purpose:** win institutional work (ministries, donors/NGOs, private developers) by showing GCE's international standing together with local capability. Secondary goals: recruit engineers and publish news.

**What I built**
- Public website with Home, About, Services, Projects (with province filters and a project register), Team (with an org chart), Careers (online job applications with CV upload), News, Contact (proposal requests) and Privacy pages.
- Three languages on every page: English (`/en`, default), Dari (`/fa`) and Pashto (`/ps`). Dari and Pashto are right-to-left. Missing translations fall back to English.
- Admin dashboard at `/admin` (Payload CMS) where staff edit all content in each language: projects, services, team, jobs, news, offices, page texts and site settings. It also has an inbox for proposal requests, job applications and profile downloads, with statuses and internal notes.
- Roles: Admin (everything), Editor (website content), HR (jobs and applications; only Admin and HR can open CVs).
- Lead capture: visitors download the company profile PDF after giving their name, organisation and email.
- Forms secured with Zod validation, a honeypot, rate limiting by the proxy-recorded visitor address (not a spoofable header), and optional Cloudflare Turnstile. Email notifications by SMTP (Mailpit locally).
- Seeded with the real company profile content in all three languages.
- Custom brand look: Islamic geometric (girih) artwork and branded placeholders until photos are uploaded. Colours live in one CSS theme block. Fonts: Archivo and Vazirmatn.
- SEO metadata, sitemap, robots.txt, security headers, production database migrations, Docker production deployment (`docker-compose.prod.yml`), S3-compatible upload storage for production.
- One-click GitHub Codespaces setup (PostgreSQL and Mailpit installed directly, no Docker-in-Docker).
- Tests: Vitest unit tests (validation, formatting, translations, SEO, IP handling), integration tests against PostgreSQL (access rules, localization, CV upload, seed) and Playwright end-to-end tests (navigation, languages, project filters, forms).
- A Word document checklist for the company director listing the information the website still needs.

**Technology:** Next.js 16 (App Router), React 19, TypeScript, Payload CMS 3, PostgreSQL 17, Tailwind CSS 4, next-intl, Zod, Nodemailer, Vitest, Playwright, pnpm, Docker, GitHub Codespaces.

**Key decision:** I chose Next.js with Payload CMS embedded in the same app over a custom-built admin or a separate API. It gives authentication, roles, per-field translations, uploads and versions out of the box, with the least custom code.

---

### Project 2: Wazir Store (store management system for a wholesale and retail store)
**Repository:** `mohammadkamalkhan2004-projects/wazir`
**Built:** 23–27 November 2026
**Client:** Wazir Store, a wholesale and retail store whose staff have basic computer skills.

**Purpose:** run the whole shop offline: selling, product registration, stock, receipts, purchases, expenses, reports and backups. Simple first, without losing features.

**Two versions with the same business logic, screens and database format** (data moves between them unchanged):
- **Desktop app (v1.0.1):** Windows `.exe` installer. Electron 33, React 18, TypeScript, better-sqlite3. All logic runs in the main process behind typed IPC, and the role is checked on every call.
- **Web app (v2.0.0):** Node.js/Express server with the same React screens in the browser, so several users can work at once. Reuses the desktop business code unchanged; only the session layer was rewritten. Installs on Windows with no `npm install`, compiler or internet needed (pre-built server, bundled SQLite engines), and opens from a desktop icon with the server hidden. Also runs in GitHub Codespaces and Docker.

**Features:** sales and receipts (numbered `R-YYYYMMDD-0001`), product registration with barcodes, inventory with batches and expiry dates, purchases and suppliers (paid / unpaid / partial), expenses, reports (revenue, cost of goods, gross profit, refunds, expenses, net profit, money owed to suppliers), low-stock, out-of-stock and expiry alerts, partial returns against the original receipt, Admin and Cashier roles, activity log, scheduled and manual backups with restore. AFN/USD currency. Export to PDF and Excel.

**Business rules I implemented**
- Each delivery creates its own batch. Sales take stock from the batch that expires first (FEFO) automatically.
- Each sale is one database transaction; a token prevents saving the same sale twice on a double-click. Stock can never go negative.
- Money stored as integer cents; quantities allow fractions (e.g. 0.5 kg).
- Cashiers cannot change prices or see cost and profit. Returns are Admin only and never edit the original sale.
- The audit log and sales history are protected by database triggers.

**Security:** bcrypt passwords with no default password, login lockout after 5 failed attempts, idle auto-lock. Web version: HttpOnly SameSite=Strict cookies, server-side permission checks, cross-site request blocking, strict Content-Security-Policy, listens on localhost by default with optional HTTPS.

**Backups:** SQLite online backup (sales never interrupted), integrity check on every backup, daily/weekly/monthly schedule, safety backup before any restore.

**Tests and docs:** business and security/backup test suites run against both versions, a desktop-vs-web parity test, browser end-to-end tests, a user guide, an installation and data migration guide, and the database schema.

**Brand:** green `#0a6102`, gold `#fdde1d`, off-white `#faf8f2`.

---

### Project 3: SSEOA website and digital transformation
**Website:** https://sseoa.af/
**Organization:** Shining Star Educational Organization of Afghanistan (SSEOA), a national NGO (Ministry of Economy registration No. 4388), operating since 2018, working in education, youth support, and agriculture and food security, with a focus on girls and women in remote regions.
**My role:** IT Professional, Website Development and Administration.

**Purpose:** strengthen SSEOA's digital presence through a professional, accessible, informative and maintainable organizational website.

**What I contributed**
- The transition to a more dynamic, responsive and user-friendly organizational website.
- Website structure, page layouts, navigation and content presentation.
- Presentation of organizational information, programs, projects and success stories.
- Research reports and publications, including document access and download.
- An interactive map of SSEOA's operational locations in Afghanistan.
- Responsive layouts and components for desktop, tablet and mobile.
- Coordinating website feedback, content updates and technical improvements with colleagues and collaborators.
- Identifying next priorities: multilingual support, website search and improved content management.

**Technology and areas:** HTML, CSS, Bootstrap, PHP, cPanel, website administration, responsive web design, digital content management.

---

### Experience and education (from my CV, December 2026)
- **IT Professional** (IT Assistant on my CV), SSEOA, Kabul, Apr 2026 to present: sole IT staff member for about 35 Head Office staff and about 10 field sites in Badakhshan; network (point-to-point ISP link, MikroTik, TP-Link); ISP transition from AFSAT to Roshan; cPanel hosting and email (SMTP, SPF, DKIM); sseoa.af maintenance; data recovery; IT documentation and monthly reports; supervises an IT intern.
- **Freelance full-stack developer**, Kabul, Nov 2026 to present: Gharnata Kabul website and Wazir Store.
- **Volunteer book designer and developer** (part time), ASAS Training & Educational Organization (ATEO), Kabul, 15 Apr to 15 Jun 2026: designed and developed stage one of a children's Islamic education book (CorelDRAW, InDesign, Photoshop, Wondershare PDF); completed and printed by ATEO for its students and beneficiaries.
- **IT Intern**, SSEOA, Sep to Nov 2025: redesigned the SSEOA website (core pages and 15+ project pages, PHP staff profile pages), created its Instagram and X accounts, Dari/English translation, ICT support.
- **Finance Officer**, Kara Farhat Consulting Services, Jan 2022 to Jan 2024.
- **Education:** Bachelor of Computer Science, Salam University, Kabul, July 2025.
- **Certifications:** Accounting and QuickBooks (Kara Farhat, 2023 to 2024), Diploma in English Language (Kardan University, 2023), Basics of Research Writing (Salam University, 2023), ICDL (2021).
- **Languages:** Dari and Pashto native, English full professional.

---

### My skills, shown by these projects
- Full-stack TypeScript: React, Next.js, Node.js, Express, Electron.
- Classic web stack: HTML, CSS, Bootstrap, PHP, cPanel hosting and website administration.
- Databases: PostgreSQL, SQLite, migrations, transactions, data integrity.
- Headless CMS (Payload), multilingual and right-to-left websites (Dari, Pashto).
- Security: authentication, roles and permissions, form spam protection, secure sessions and headers.
- Testing: Vitest, Playwright, integration and parity tests.
- Delivery: Windows installers, Docker, GitHub Codespaces, clear docs for non-technical users.
