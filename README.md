# Mahesh — GenAI Full Stack Java Developer Portfolio

A production-ready, dark-themed engineering portfolio built with **React, TypeScript, Tailwind CSS, Framer Motion, and Lucide Icons**. Designed to showcase enterprise Java & Spring Boot backend capabilities, Angular/React frontend craft, and practical Generative AI engineering (Gemini, Claude, Spring AI, LangChain4j, RAG, Tool Calling, and MCP) without fabricated metrics or generic template clutter.

---

## 1. Final Folder Structure

```text
Mahesh Portfolio/
├── .github/
│   └── workflows/
│       └── deploy.yml                  # Automated GitHub Pages build & deployment
├── api/
│   └── assistant-proxy.example.ts      # Optional secure serverless proxy for live LLM Q&A
├── public/
│   ├── favicon.svg                     # Brand vector favicon
│   ├── og-cover.svg                    # Open Graph preview image
│   ├── robots.txt                      # Search crawler rules
│   ├── sitemap.xml                     # SEO sitemap
│   └── Mahesh_Resume_Template.pdf      # Downloadable resume PDF (replace with yours)
├── src/
│   ├── components/
│   │   ├── assistant/
│   │   │   └── PortfolioAssistant.tsx  # Isolated optional Q&A widget (proxy or local grounded)
│   │   ├── layout/
│   │   │   ├── Footer.tsx              # Footer with social links & back-to-top
│   │   │   └── Navbar.tsx              # Sticky glassmorphic nav + scroll-spy + mobile drawer
│   │   ├── sections/
│   │   │   ├── AboutSection.tsx        # Narrative + 11 engineering capability pillars
│   │   │   ├── AiLabSection.tsx        # 10 GenAI experiments + code pattern inspector
│   │   │   ├── ArchitectureSection.tsx # 6 interactive system topology SVG diagrams
│   │   │   ├── ContactSection.tsx      # Direct links, copy email, validated working form
│   │   │   ├── EducationSection.tsx    # Academic qualifications, certs & AI learning
│   │   │   ├── ExperienceSection.tsx   # Professional timeline (honest placeholders)
│   │   │   ├── GithubSection.tsx       # Curated repos + optional live GitHub API sync
│   │   │   ├── HeroSection.tsx         # Identity hero + interactive stack architecture card
│   │   │   ├── ProjectsSection.tsx     # Detailed case studies + deep-dive modal
│   │   │   └── SkillsSection.tsx       # 6-category stack matrix (Experienced vs Learning)
│   │   └── ui/
│   │       ├── ArchitectureSvg.tsx     # Declarative technical SVG topology renderer
│   │       ├── MotionReveal.tsx        # Reduced-motion-aware Framer Motion wrapper
│   │       ├── SectionHeader.tsx       # Consistent section eyebrow & heading
│   │       └── TechBadge.tsx           # Typed technology badge pills
│   ├── data/
│   │   └── portfolioData.ts            # Single source of truth for all content & config
│   ├── types/
│   │   └── portfolio.ts                # TypeScript domain models
│   ├── utils/
│   │   └── resumePdf.ts                # Resume download helper
│   ├── App.tsx                         # Main app shell with MotionConfig reducedMotion="user"
│   ├── index.css                       # Tailwind setup & custom design tokens
│   └── main.tsx                        # React entry point
├── index.html                          # SEO metadata, Open Graph, JSON-LD & Google Fonts
├── package.json
├── tailwind.config.js
├── tsconfig.json
├── tsconfig.app.json
├── tsconfig.node.json
└── vite.config.ts                      # GitHub Pages compatible base path config
```

---

## 2. Installation & Local Development

Prerequisites: **Node.js 20+** and **npm 9+**.

```bash
# 1. Install dependencies
npm install

# 2. Start local development server (http://localhost:5173)
npm run dev

# 3. Typecheck strictly
npm run typecheck

# 4. Build production bundle (outputs to dist/)
npm run build

# 5. Preview production build locally
npm run preview
```

---

## 3. GitHub Pages Deployment Instructions

`vite.config.ts` uses `base: process.env.VITE_BASE_PATH || './'`, which works cleanly on both custom root domains and GitHub Pages project URLs (`https://<username>.github.io/<repo-name>/`).

### Option A: Automated GitHub Actions (Recommended)
1. Push this repository to GitHub with `main` as your default branch.
2. In your GitHub repository, open **Settings → Pages**.
3. Under **Build and deployment → Source**, select **GitHub Actions**.
4. Push any commit to `main` (or run the workflow manually from **Actions → Deploy Portfolio to GitHub Pages**).
5. Update `public/robots.txt` and `public/sitemap.xml` with your live GitHub Pages URL.

### Option B: Manual Build Deployment
```bash
# Build with explicit repository subpath if desired
VITE_BASE_PATH=/your-repo-name/ npm run build
```
Publish the generated `dist/` folder to your `gh-pages` branch.

---

## 4. Personal Information & Assets Checklist (Required Before Publishing)

All personal details and unverified items are intentionally isolated in **`src/data/portfolioData.ts`** so no fake claims are made:

1. **Identity & Links (`profileConfig` in `src/data/portfolioData.ts`)**:
   - Update `fullName` (`Mahesh [Your Last Name]`), `location`, and `email`.
   - Set `githubUsername` (enables live public repo loading in the GitHub section), `githubUrl`, and `linkedinUrl`.
   - Set `isPersonalInfoPlaceholder: false` once your real bio is entered.
2. **Resume PDF (`public/Mahesh_Resume_Template.pdf`)**:
   - Replace `public/Mahesh_Resume_Template.pdf` with your actual exported PDF resume (or update `resumePath` & `resumeDownloadName`).
3. **Real Projects vs Reference Architectures (`projectCaseStudies`)**:
   - Add your real implemented projects with `status: 'Production Project'`, real `githubUrl`, and `liveDemoUrl`.
   - Keep or remove any of the 4 `Reference Architecture` case studies depending on which ones you implement.
4. **Skills Honesty (`skillCategories`)**:
   - Review each skill's `maturity` (`'Experienced'` vs `'Currently Learning'`) so it matches your actual hands-on experience.
5. **Professional Experience & Education (`experienceTimeline`, `educationList`, `certificationsAndLearning`)**:
   - Replace all `[Placeholder]` entries with your verified employers, dates, responsibilities, degrees, and certifications.
6. **Contact Form Background Delivery (Optional)**:
   - Out-of-the-box, the validated contact form opens a pre-filled `mailto:` email draft and provides a 1-click copyable inquiry draft.
   - To submit forms in the background without opening an email client, create a free Formspree or Web3Forms endpoint and set `contactFormEndpoint` in `src/data/portfolioData.ts`.
7. **Optional Live AI Assistant Proxy**:
   - Currently runs in **Grounded Local Q&A Mode** (zero API keys, strictly answers from `portfolioData.ts`).
   - To enable live Gemini/Claude answers, deploy `api/assistant-proxy.example.ts` on a serverless host with your API key in server environment variables and set `assistantProxyUrl` in `src/data/portfolioData.ts`.
8. **SEO URLs (`public/sitemap.xml`, `public/robots.txt`, `index.html`)**:
   - Replace `your-github-username` / `your-repo-name` with your live deployed URL.
