export type ExperienceItem = {
  dates: string

  role: string

  company: string

  text?: string

  bullets?: string[]

  tags: string[]
}

export const experience: ExperienceItem[] = [
  {
    dates: "Jun 2025 — Present",

    role: "Volunteer Software Development Engineer in Test (SDET)",

    company: "I Care Center · Olongapo City, Philippines",

    bullets: [
      "Developed 390 automated tests using Deno, Cypress, Catch2, and Qt Test, plus 30 Playwright test plans, with GitHub Actions quality gates for regression, security, and build validation.",

      "Modernized a legacy Weebly website into a containerized Next.js SSR platform using TypeScript, Supabase, and PostgreSQL, serving 7 ministries and 3 user roles through domain-driven architecture.",

      "Engineered a cross-platform OBS and ProPresenter control system using Electron, Capacitor, and WebSockets, reducing livestream misclicks by 20% through automated camera monitoring.",

      "Architected an open-source C++20/Qt presentation system using TDD and modular design, achieving 42.6 MB peak RAM usage on Intel Celeron N4000 hardware, 85.8% below its memory ceiling.",

      "Integrated OpenAI Codex, Google Antigravity, and GitHub Copilot into AI-assisted engineering workflows for software development, test automation, architectural refactoring, and defect resolution.",
    ],

    tags: [
      "SDET",

      "Playwright",

      "Cypress",

      "Next.js",

      "C++20 / Qt",

      "GitHub Actions",
    ],
  },

  {
    dates: "Jan 2024 — Present",

    role: "Volunteer Production Staff",

    company: "I Care Center · Olongapo City, Philippines",

    bullets: [
      "Supported 140+ live productions using OBS and ProPresenter, correcting 90+ pre-broadcast errors within a 9–15-member team.",

      "Resolved 25+ web and livestream production bugs, documenting recurring defects and implementing preventive fixes.",
    ],

    tags: [
      "OBS & ProPresenter",

      "Live Production",

      "Defect Triage",

      "Broadcast Operations",
    ],
  },

  {
    dates: "May 2023 — Present",

    role: "Bookkeeper",

    company: "TDA Car Rental · Olongapo City, Philippines",

    bullets: [
      "Prepared 250+ client billings and maintained financial records, including receipts, billing statements, and customer rates.",

      "Processed 15 percentage and income tax returns via BIR eBIRForms and handled 100+ customer inquiries via email.",
    ],

    tags: [
      "Bookkeeping",

      "Financial Records",

      "BIR eBIRForms",

      "Client Billing",
    ],
  },
]
