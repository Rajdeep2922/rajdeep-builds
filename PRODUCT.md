# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

React + Vite + JavaScript/JSX (built from scratch; no Next.js, TypeScript, Shadcn UI, or Lucide). Animation via GSAP + ScrollTrigger + `@gsap/react` (`useGSAP`) over native browser scrolling (no Lenis unless a specific interaction genuinely requires it).

## Users

- **Primary:** Engineering hiring managers and technical recruiters evaluating Rajdeep Singh for web development internships and full-stack/product engineering roles—scanning quickly for shipped systems, measured latency/VRAM/bundle benchmarks, architectural depth, and direct contact options.
- **Secondary:** Technical peers and collaborators inspecting live deployments and engineering architecture.

## Product Purpose

Present Rajdeep Singh's full-stack web engineering and local-AI systems work with concrete, verifiable proof—combining live production MERN deployments, measured performance optimizations, Rust/Tauri desktop engineering, and bespoke frontend craft—so evaluators can verify technical depth quickly and reach out via email, phone, or LinkedIn.

## Positioning

Unlike static resume lists or generic dark-mode developer templates, Rajdeep builds both production MERN web platforms and systems-level local AI software with verifiable engineering benchmarks: a dual-portal RBAC P2P loan platform with 93% faster MongoDB queries, 75% smaller Vite bundle, sub-50ms Socket.IO messaging, and `pdfmake` NOC/agreement pipelines (`Money Lender App`); a 100% offline 25K-LOC Rust + Tauri 2 + CUDA `whisper.cpp` / `llama.cpp` Windows AI meeting assistant (`MeetMind AI`); and a bidirectional MERN real-time chat platform (`Quick Chat`)—anchored by his authentic portrait and original visual art direction.

- **Approved Hero Headline (Verbatim, Non-Negotiable):** `"I turned loan workflows into a working product. Now I'm building AI that stays local."`

## Operating Context

Reviewed on desktop monitors/laptops (1280–1440px) and mobile devices (375–390px) by busy hiring managers and engineers who verify claims through live deployment links, genuine product captures, concrete architectural breakdowns, and resume credentials.

## Capabilities and Constraints

- **Non-negotiable Stack:** React + Vite + JavaScript/JSX built from scratch. Strictly forbid Next.js, TypeScript, Shadcn UI, and Lucide.
- **Visual Direction Authority:** `DESIGN.md` (**Sunlit Plaster Monograph**) governs all visual art direction, palette, composition, spacing, sharp corners, and restrained animation.
- **Typography:** Exactly three font families overall—**Boska** (display), **Satoshi** (body/UI), and **Chivo Mono** (technical monospace); no banned fonts (`IBM Plex Mono`, `Space Mono`, `Inter`, etc.) and no default system fonts.
- **Scroll & Motion:** Prefer native browser scrolling (do not install Lenis unless genuinely required); use GSAP, ScrollTrigger, and `@gsap/react` (`useGSAP`) for properly scoped animations and cleanup.
- **Hero Portrait Integrity:** Use the actual portrait `Gemini_Generated_Image_d5xqowd5xqowd5xq.png` inside the `assets` directory (`src/assets/`) as the hero figure. Do not fabricate a replacement or claim background removal or artificial recoloring has been completed. *(Currently at `D:\Rajdeep-Singh\Gemini_Generated_Image_d5xqowd5xqowd5xq.png` prior to Vite scaffolding.)*
- **Genuine Project Captures:** Use Playwright to capture genuine `Money Lender App` screenshots from `https://money-lender-app.vercel.app` where accessible. Never fabricate project screenshots or metrics.
- **Workflow Gate (Hero-First):** Build the hero first, inspect it in a real browser at desktop and mobile sizes, present screenshots, and **STOP for user approval** before building remaining sections.
- **Truthfulness & Scope:** Verify every project claim and benchmark strictly against `PRODUCT.md` and actual project information. Do not invent additional achievements, testimonials, or unconfirmed links.
- **Undecided / Open Items:**
  - Exact GitHub profile URL and `MeetMind AI` GitHub repository URL (rendered as `GitHub` link text in the attached resume PDF).
  - Accessibility confirmation when running Playwright against `https://money-lender-app.vercel.app` (and `https://mern-chatbox.vercel.app` if captured).
  - Whether a downloadable copy of the updated resume PDF should be hosted in Vite `public/`.

## Brand Commitments

- **Identity:** Rajdeep Singh — Full-Stack Product Engineer (Andal, West Bengal, India).
- **Approved Hero Headline:** `"I turned loan workflows into a working product. Now I'm building AI that stays local."`
- **Primary Hero Asset:** `Gemini_Generated_Image_d5xqowd5xqowd5xq.png` (authentic unedited sunlit portrait against pale limestone wall, muted slate-blue graphic tee, dark wireless earbuds).
- **Verified Contact Channels:** `dk708362@gmail.com` · `+91 79082 17714` · LinkedIn (`https://www.linkedin.com/in/rajdeep-singh-3900b12b9/`).
- **Aesthetic Guardrail:** Guided by `DESIGN.md` (**Sunlit Plaster Monograph**); zero generic AI-generated website aesthetics.

## Evidence on Hand

- **Hero Portrait:** `D:\Rajdeep-Singh\Gemini_Generated_Image_d5xqowd5xqowd5xq.png` (4 MB PNG; warm golden-hour sidelight portrait, used directly without replacement or fake cutout/recoloring).
- **Updated Resume Source:** User-supplied updated `d:\rajdeep_singh_resume_v4 (2).pdf` (attached in chat).
- **Project 1 — Money Lender App** (`https://money-lender-app.vercel.app` · Nov 2025 – Jan 2026):
  - Stack: React 19, Node.js, Express.js, MongoDB, Socket.IO, Tailwind CSS, Zustand, TanStack Query.
  - Verified Work & Metrics: Production-grade P2P loan management platform with dual-portal RBAC (Admin & Borrower) automating origination, EMI scheduling, foreclosure, and NOC generation via `pdfmake`; reduced MongoDB query latency by 93% (350ms -> <25ms) across 15+ endpoints via compound indexes (`lenderId`, `status`, `dueDate`) and lean aggregation pipelines; eliminated Render cold-start delays (30–50s -> ~0s) via automated heartbeat health-pings + TanStack Query v5 background revalidation; cut frontend bundle size by 75% (3.8MB -> 320KB) via Vite route-level code splitting & lazy loading and reduced network payload by 70% via Brotli/Gzip; delivered sub-50ms Socket.IO lender–borrower messaging cutting server overhead by 98%; tested with Jest, Supertest & MongoDB Memory Server.
  - Visual Capture Plan: Genuine browser screenshots to be captured via Playwright during project-section implementation (where accessible).
- **Project 2 — MeetMind AI** (Oct 2026 – Present):
  - Stack: Rust, Tauri 2, React, SQLite, ONNX Runtime, Whisper.cpp, Llama.cpp, CUDA, Chrome MV3.
  - Verified Work & Metrics: 100% offline Windows AI meeting assistant (25K LOC, 41 Tauri IPC commands, 20 SQLite/FTS5 tables) with zero-drop dual-track WASAPI capture in Rust (0 overruns, +0.22 ppm drift, 0.046% CPU / 13.26 MB RSS over a 30-min soak, 361/361 valid WAV chunks); optimized CUDA `whisper.cpp` (`large-v3-turbo-q5_0`) on 4 GB GTX 1650 via Turing `-nfa` flags cutting transcription latency 94–96% (~62.8s -> 2.4–3.9s/window) and pinned Silero VAD + 192-dim CAM++ diarization to CPU ONNX Runtime at 0 MiB VRAM (dual-CUDA peak under 3.21 GiB / 4 GiB); built EN/HI/BN multilingual pipeline (pure-Rust `rubato` resampling + `Qwen2.5-3B`) cutting Bengali WER 300% -> 20.0% and EN-HI mix WER 72.2% -> 27.8%, with Map-Reduce `llama.cpp` (18.2 tok/s) grounding outputs to verified SQLite `segment_ids` (Jaccard >= 0.72); shipped Chrome MV3 extension + origin-locked Rust WebSocket bridge for live Google Meet telemetry (11/11 acceptance checks across 2-, 3-, and 5-person calls; 39/39 automated tests in 4.83s).
- **Project 3 — Quick Chat** (`https://mern-chatbox.vercel.app` · Jan 2026 – Feb 2026):
  - Stack: React.js, Node.js, Express.js, MongoDB, Socket.IO, JWT, Cloudinary, Tailwind CSS.
  - Verified Work: Full-stack MERN chat application with Socket.IO bidirectional real-time messaging, JWT auth flow with protected routes, Cloudinary image/profile upload management, online/offline presence tracking, unread notification badges, and user search.
- **Education:** Bachelor of Computer Applications (BCA), ABS Academy of Science, Technology & Management, Andal, West Bengal (2024 – 2028).
- **Certifications & Activities:** Web Development (Codewithharry — Virtual, Aug–Oct 2025); TypeScript (freeCodeCamp.org — Virtual, Oct–Nov 2025); member of college tech community, team contributor in group software projects, active GitHub contributor.
- **Confirmed Technical Skills:**
  - *Languages:* JavaScript, TypeScript, Rust, Java, HTML, CSS
  - *CS Fundamentals:* OOP (Java), Data Structures & Algorithms, RESTful Architecture, System Design Basics
  - *Frontend:* React.js, Next.js, Tailwind CSS, Zustand, TanStack Query, Vite
  - *Backend:* Node.js, Express.js, REST APIs, Socket.IO, JWT, bcrypt, `node-cron`
  - *Database:* MongoDB (Aggregation Pipelines, Compound Indexes), SQLite (WAL, FTS5)
  - *AI & Systems:* ONNX Runtime, Whisper.cpp, Llama.cpp, CUDA 12.4, Tauri 2, Windows WASAPI
  - *Testing & Security:* Jest, Supertest, MongoDB Memory Server, Helmet, Zod, Joi
  - *Tools:* Git, GitHub, Cloudinary, `pdfmake`, Chrome Extensions (MV3), Recharts
- **Explicit Absences (Do Not Fabricate):** No client quotes/testimonials, no employer endorsements, no invented achievements, no fabricated screenshots, and exact GitHub repository/profile URLs remain unconfirmed until provided.

## Product Principles

1. Lead with shipped engineering proof—real architectural mechanisms, verified latency/VRAM/bundle benchmarks, genuine captured screenshots, and live deployment links—rather than vague claims.
2. Respect the evaluator's time: present Rajdeep's approved headline, authentic portrait, flagship projects (`Money Lender App`, `MeetMind AI`, `Quick Chat`), core technical breadth, and contact path clearly from the first screen onward.
3. Prove interface craft in the portfolio itself through custom typography (`Boska`, `Satoshi`, `Chivo Mono`), structural discipline, bespoke SVG marks/icons, and GSAP-scoped motion.
4. Preserve factual integrity: every claim traces strictly to `PRODUCT.md` evidence; unconfirmed links or assets remain open rather than invented.
5. Keep the React + Vite + JavaScript/JSX architecture clean, zero-Lucide, zero-Shadcn, zero-TypeScript, and zero-Next.js, executing hero-first with explicit user approval before building downstream sections.

## Accessibility & Inclusion

- Target WCAG 2.2 AA contrast (`>= 4.5:1` for body/labels, `>= 3:1` for large headlines and UI boundaries).
- Full keyboard operability (`Tab` order aligned with visual order, visible `:focus-visible` indicators never obscured by fixed navigation, skip-to-content link).
- Meaningful `alt` text on the hero portrait and genuine project captures; `aria-hidden="true"` on purely decorative graphics; `aria-label` on icon-only controls.
- Minimum `44x44px` interactive tap targets with adequate spacing; tiered `prefers-reduced-motion` support via CSS and GSAP `gsap.matchMedia()`.
