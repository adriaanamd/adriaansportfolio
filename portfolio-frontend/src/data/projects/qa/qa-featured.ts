import type { FeaturedProject } from "../types"

import camFleaImage from "../../../project-assets/qa/camflea-qa.png"

import rServiceImage from "../../../project-assets/qa/rservice-qa.png"

import shekinahImage from "../../../project-assets/qa/shekinah-qa.png"

import shekinahProductionImage from "../../../project-assets/qa/shekinah-production.jpg"

export const qaFeaturedProjects: FeaturedProject[] = [
  {
    slug: "camflea-qa",

    title: "Project CamFlea",

    image: camFleaImage,

    eyebrow: "QA case study · Marketplace application",

    description:
      "A flea marketplace application designed for students of institutions. Originally built as a Software Engineering 1 and 2 project (final defense on December 9, 2025), then rebuilt in November 2026 with a better architecture and a CBF recommendation algorithm, with heavy use of tests to preserve old application behavior.",

    tags: [
      "Vitest",

      "Testing Library",

      "TypeScript",

      "React",

      "TanStack Start",

      "Tailwind CSS",

      "Supabase",

      "PostgreSQL",
    ],

    link: "https://github.com/adriaanamd/camflea",

    linkLabel: "New repository",

    liveDemo: "https://camflea-main.vercel.app/",

    liveLabel: "Live site",

    extraLinks: [
      {
        label: "Old site",
        url: "https://camflea-newer2.vercel.app/",
      },
      {
        label: "Old repository",
        url: "https://github.com/adriaanamd/camflea-new",
      },
    ],

    accent: "wine",

    caseStudy: {
      track: "qa",

      teamLabel: "Team · Project CamFlea",

      team: [
        { name: "Adriaan Dimate", role: "Full-Stack Engineer" },
        { name: "James Lawrence Dela Cruz", role: "Full-Stack Engineer" },
      ],

      subtitle:
        "Enforcing legacy behavioral parity, zero direct frontend DB queries, and CBF recommendation accuracy across a 5-layer test architecture.",

      role: "QA Lead & Full-Stack Engineer",

      context: "SE1–SE2 Project (Defended Dec 9, 2025) → Nov 2026 Rebuild",

      focus: "5-Layer Vitest Suite · RLS Security · CBF Regression",

      metrics: [
        {
          value: "5 Layers",

          label:
            "Unit, Server Integration, Supabase RLS, UI, and E2E Workflow suites in camflea-test/",
        },

        {
          value: "36+ → 0",

          label:
            "Direct frontend Supabase queries audited and migrated to SECURITY DEFINER RPCs",
        },

        {
          value: "CBF + Parity",

          label:
            "Strict TDD compatibility contract preserving all legacy SE1–SE2 marketplace flows",
        },
      ],

      sections: [
        {
          eyebrow: "01 · Context & Risk",

          title:
            "Rebuilding a monolithic student marketplace without breaking legacy contracts",

          body: "Originally completed for Software Engineering 1 & 2 with its final defense on December 9, 2025, CamFlea was rebuilt in November 2026 from its legacy codebase (camflea-legacy) into a modular TanStack Start + Supabase architecture with a Content-Based Filtering (CBF) recommendation engine. Furthermore, a security audit uncovered 36+ direct supabase.from() calls across 15 frontend files—exposing table schemas and risking Row-Level Security (RLS) bypasses.",
        },

        {
          eyebrow: "02 · Test Strategy & Coverage",

          title:
            "Treat the legacy app as an executable compatibility contract under strict TDD",

          body: "Before migrating vertical slices or retiring the monolithic camflea-app.tsx, every route, state transition, and access rule was locked down in camflea-test/:",

          bullets: [
            "5-Layer Test Architecture: Organized into unit/domain & validation, integration/server, integration/supabase (schema, seed, profile projections), ui/features (browse, listing detail, messages, notifications, accessibility), and security/workflows.",

            "Zero-Frontend-Query Verification: Audited and replaced direct browser queries with SECURITY DEFINER PostgreSQL RPCs and typed TanStack createServerFn wrappers.",

            "CBF Recommendation & Browse Checks: Verified category filtering, single/range/hidden price semantics, and CBF similarity ranking across campus listings.",
          ],
        },

        {
          eyebrow: "03 · Edge Cases & Key Findings",

          title:
            "Atomic transaction lifecycles, message privacy, and RBAC escalation checks",

          body: "Dedicated security and integration tests targeted the highest-risk marketplace failure modes:",

          bullets: [
            "Transaction snapshot integrity (transaction-contract.test.ts): Verified that cart → purchase request → seller acceptance → receipt confirmation → completion/cancellation lock rows atomically and snapshot listing title and price so subsequent edits cannot alter past orders.",

            "Cross-user privacy & RBAC (message-privacy.test.ts, admin-report-access.test.ts): Confirmed that non-participants cannot read thread messages, editable student profiles cannot self-grant staff roles in public.user_roles, and banned/restricted accounts fail safely at the DB boundary.",

            "Accessibility & keyboard recovery (accessibility.test.tsx): Tested dialog focus management, visible labels, and recoverable network/validation error states.",
          ],
        },

        {
          eyebrow: "04 · Outcome & Release Confidence",

          title:
            "A hardened campus marketplace with provable parity and security boundaries",

          body: "By treating legacy behavior as an executable test contract and enforcing strict TDD on every vertical slice, the November 2026 rebuild shipped with clean domain separation, verified CBF discovery, and database-enforced authorization.",
        },
      ],

      takeaway:
        "The browser may request actions, but it should never decide whether they are allowed. Pairing legacy parity tests with database-level RLS and RPC contracts made the rebuild both safer and faster.",
    },
  },

  {
    slug: "shekinah-qa",

    title: "Project Shekinah",

    image: shekinahImage,

    eyebrow: "QA & systems case study · Worship presentation engine",

    description:
      "A full-scale native C++20 and Qt 6 ProPresenter replacement architected and stress-tested under strict TDD for I Care Balaybay Mountain Church and I Care SBMA. Engineered with decoupled domain/media layers, SQLite storage, and a staged memory governor to run live worship lyrics, sermon decks, looping video backgrounds, and dual-monitor audience output on 4 GB Celeron N4000 Windows hardware.",

    tags: [
      "C++20 & Qt 6",

      "Catch2 & CTest",

      "Qt 6 Test",

      "Performance & Memory QA",

      "SQLite",
    ],

    link: "https://github.com/icarechurch/Shekinah",

    liveDemo: "https://github.com/icarechurch/Shekinah/releases/",

    accent: "sage",

    caseStudy: {
      track: "qa",

      subtitle:
        "Architecting a native C++20/Qt 6 ProPresenter replacement and enforcing a <300 MB working-set ceiling, ≤100 ms p95 live cue latency, and 9-lane Catch2 + Qt Test verification on Celeron N4000 hardware.",

      role: "Lead Software Engineer & Test Architect",

      context:
        "I Care Balaybay Mountain Church & I Care SBMA · ProPresenter Replacement",

      focus:
        "C++20/Qt 6 Architecture · 9 CTest Suites · <300 MB Resource Governor",

      metrics: [
        {
          value: "9 Suites",

          label:
            "Blocking CTest lanes: Smoke, Support, Domain, Storage, Application, Media, UI, E2E & Performance",
        },

        {
          value: "< 300 MB",

          label:
            "Hard process working-set ceiling with staged ResourceGovernor eviction at 220/250/270 MB",
        },

        {
          value: "≤ 100 ms",

          label:
            "Direct cue-to-program latency p95 and 33.3 ms (1080p30) frame budget on Celeron N4000",
        },
      ],

      sections: [
        {
          eyebrow: "01 · Context & Risk",

          title:
            "Replacing ProPresenter on modest church hardware without dropping a live worship cue",

          body: "Built as a full-scale ProPresenter replacement for I Care Balaybay Mountain Church and I Care SBMA, Project Shekinah had to deliver a complete live worship presentation workflow—reusable songs with continuous-text reflow editing, ordered sermon decks, file-backed image and looping MP4/H.264 backgrounds, a responsive 1–6 column operator cue grid, and full-screen dual-monitor audience output—while running reliably on two-core Intel Celeron N4000 Windows PCs with UHD 600 graphics and 4 GB of RAM. Unlike cloud-backed web apps, an offline native media engine on constrained hardware has zero margin for memory leaks, UI stalls, or accidental live-output mutations.",
        },

        {
          eyebrow: "02 · Systems Architecture & SWE Design",

          title:
            "Engineering a testable C++20/Qt 6 desktop engine for deterministic low-RAM execution",

          body: "Extreme hardware constraints meant testability had to be engineered into the software architecture from day one rather than bolted on afterward:",

          bullets: [
            "Layered C++20 Boundaries & Feature-Sliced Qt UI: Isolated pure Qt-independent presentation domain rules (presentation_engine) from application services (presentation_service, song_reflow, song_text_importer), SQLite storage repositories, media decoding/caching, and Feature-Sliced Qt 6 widgets so core state transitions run headless in milliseconds.",

            "Decoupled Operator & Dual-Monitor Program Pipeline: Separated operator preview, editing (ReflowEditorDialog, floating Inspector), and service-order navigation from the live AudienceOutput renderer so explicit cue activation, Clear, and Blackout transitions remain deterministic under live service pressure.",

            "Local-First SQLite & Bounded Resource Management: Built transactional SQLite repositories with content-hashed media deduplication alongside a dedicated ResourceGovernor and byte-bounded texture/media pools (36 MiB active still-image cap) to prevent runaway VRAM/RAM growth on 4 GB machines.",
          ],
        },

        {
          eyebrow: "03 · Test Strategy & Coverage",

          title:
            "Strict TDD across 9 CTest architectural lanes and an automated N4000 benchmark executable",

          body: "Because live dual-monitor media playback, SQLite persistence, and memory ceilings fail in subtle, hardware-dependent ways, every architectural boundary was locked down by dedicated Catch2 v3 and Qt Test executables:",

          bullets: [
            "9 Blocking CTest Executables: Covered smoke, test-support fixtures, pure Qt-independent domain logic (presentation_engine_test), application contracts (presentation_service, song_reflow, song_text_importer, resource_governor), SQLite repositories and atomic asset/sermon importers, media caches, 13 Qt Test UI widget suites, operator-to-output E2E, and memory budget gates.",

            "Operator-to-Output E2E Verification (operator_to_output_test.cpp): Programmatically drives ShekinahWindow with QTest—creating a SQLite project folder, importing sermon slides, activating library rows, left-clicking cue cards, and asserting that AudienceOutput enters ProgramMode::cue with the rendered slide before verifying Clear and Blackout recovery.",

            "Windows UCRT64 Debug & Release CI + Benchmark Artifact: GitHub Actions compiles with -Wall -Wextra -Wpedantic -Werror across both debug and release MSYS2 UCRT64 presets, runs the full unfiltered CTest gate, and executes shekinah_n4000_bench.exe to upload JSON telemetry (working set, cue latency p95, CPU p95, decode path, and governor transitions).",
          ],
        },

        {
          eyebrow: "04 · Edge Cases & Key Findings",

          title:
            "Staged memory governance, atomic SQLite asset rollbacks, and non-live editing isolation",

          body: "Automated contract, UI, and performance tests targeted the highest-severity failure modes that crash or stall live church services:",

          bullets: [
            "Staged ResourceGovernor & Byte-Bounded Pools (resource_governor_test.cpp, memory_budget_test.cpp): Verified that the 36 MiB active still-image cap and 1-second process working-set sampler deterministically purge non-live caches at 220 MB, cancel queued imports and release inactive media at 250 MB, and block new live video loads at 270 MB before hitting the 300 MB hard gate.",

            "Live Program Isolation & UTF-8 Reflow Integrity: Verified that selecting service-order items, dragging assets onto songs or slide ranges, opening the right-click floating Inspector, or editing continuous lyric text with Ctrl+Enter slide-break markers in ReflowEditorDialog never mutates the live audience monitor until an operator explicitly left-clicks a cue.",

            "Content-Hashed Deduplication & Transactional Rollback: Confirmed that importing identical media reuses existing content-hash asset records, removing service-order items never deletes underlying reusable songs or media files, and failed imports roll back SQLite metadata atomically.",
          ],
        },

        {
          eyebrow: "05 · Outcome & Release Confidence",

          title:
            "A deterministic, low-footprint native worship engine used live in production",

          body: "By pairing clean C++20/Qt 6 architectural boundaries with blocking CTest gates for memory ceilings, cue-to-output latency, and operator UI isolation under -Werror, Project Shekinah is used directly in production during live church services—holding steady on modest Windows tablet and 4 GB Intel Celeron N4000 hardware while limiting peak CPU utilization to 48%.",

          image: shekinahProductionImage,

          imageAlt:
            "Project Shekinah running live in production on a Fujitsu Windows tablet alongside a handheld mobile remote during an outdoor church service",

          imageCaption:
            "Live in production: Project Shekinah running directly on a Fujitsu Windows tablet during a church service, paired with a companion phone remote.",

          imagePosition: "center",
        },
      ],

      takeaway:
        "When building live event software for constrained hardware, architecture and QA are inseparable—clean C++20 boundaries make performance, memory budgets, and UI isolation executable test contracts enforced on every build.",
    },
  },

  {
    slug: "rservice-qa",

    title: "Project RService",

    image: rServiceImage,

    eyebrow: "Black-box QA & rebuild · School transport",

    description:
      "A pure black-box QA reconstruction of the 2023 RSHS III school transport monitoring app, rebuilt in Angular 22, Capacitor, and Supabase solely from memory of my own 2023 usage and the original research papers—with no access to the initial application's codebase. I did not develop the first application, but I own its final output.",

    tags: [
      "Black-Box QA",

      "Playwright",

      "Vitest",

      "Angular 22",

      "Capacitor",

      "TypeScript",

      "Supabase",

      "PostgreSQL RLS",

      "Deno Edge Functions",

      "Leaflet",
    ],

    link: "https://github.com/adriaanamd/Project-RService",

    linkLabel: "Rebuild repository",

    liveDemo: "https://rservice.netlify.app/",

    liveLabel: "Live site",

    accent: "sand",

    caseStudy: {
      track: "qa",

      teamLabel: "Credits · Original 2023 Application",

      team: [
        {
          name: "Adriaan Dimate",
          role: "2023 Output Owner · 2026 Rebuild & Black-Box QA",
        },
        {
          name: "Loudel M. Manaloto",
          role: "Original 2023 App Creator (@loudelmanaloto)",
          url: "https://github.com/loudelmanaloto",
        },
        {
          name: "Vlad Lagusima",
          role: "Original 2023 App Co-Creator",
        },
      ],

      subtitle:
        "Black-box QA and reconstruction of a 2023 school transport monitoring app from memory and research papers—without the original source code.",

      role: "Black-Box QA Lead & Rebuild Engineer",

      context:
        "RSHS III 2023 Capstone Output → Dec 2026 Angular + Supabase Rebuild",

      focus:
        "Black-Box Parity · 26 Unit + 6 E2E Specs · 17 RLS Migrations",

      metrics: [
        {
          value: "S1–S10",

          label:
            "Original Capstone screens reconstructed from 2023 user memory and research papers (no initial codebase)",
        },

        {
          value: "26 + 6 Specs",

          label:
            "Vitest/Angular unit specs and Playwright E2E flows across Student, Driver, Parent & Admin",
        },

        {
          value: "17 Migrations",

          label:
            "Supabase PostgreSQL schema, default-deny RLS policies, and transactional RPCs protecting minors",
        },
      ],

      sections: [
        {
          eyebrow: "01 · Context & The \"No Codebase\" Challenge",

          title:
            "Black-box QA driven by 2023 usage memory and zero original source access",

          body: "Originally built in 2023 by Loudel M. Manaloto (@loudelmanaloto) and Sir Vlad Lagusima for Regional Science High School III's Senior High School I3 and Capstone research, RService solved real campus commute issues along Subic Bay Freeport's mountain road—unannounced rider absences, boarding delays (rated 1.77/5 JHS and 1.68/5 SHS for boarding within 10 minutes), and missing contact or location visibility. I did not develop the first application, but I own its final output—and without access to the initial codebase, this rebuild became a pure black-box QA challenge anchored on my own 2023 usage memory alongside the June 2023 Capstone and July 2023 I3 papers.",
        },

        {
          eyebrow: "02 · Black-Box Reconstruction Strategy",

          title:
            "Turning remembered user flows (S1–S10) into testable contracts",

          body: "Every remembered screen and role workflow was documented into a PRD and rebuilt across an Angular 22 (standalone + Signals) + Capacitor Android client and Supabase backend:",

          bullets: [
            "Onboarding & Auth (S1–S3): Welcome 3-slide carousel, role-aware Sign In / Create Account (Student, Driver, Parent) with Data Privacy Act of 2012 consent and Continue with Google (Coming Soon).",

            "Live Tracking & Comms (S4–S6): Leaflet location tracker centered on RSHS III Kalayaan Heights with JDC-style initials pins, freshness/stale indicators, fullscreen toggle, and Service Group / Direct Messaging featuring the 5 original quick-replies (including absence flagging) and offline queueing.",

            "Rides, Feedback, Settings & Admin (S7–S10 + /admin): Live location-sharing toggle, Driver On Boarding sheet (Pick Up / Drop), history logs, ride feedback stream, copyable User/Service Codes with parent-link approval, plus a new web-only /admin portal for capacity and fleet oversight.",
          ],
        },

        {
          eyebrow: "03 · Test Strategy & Verification",

          title:
            "Locking down UI parity, guards, and SQL security across three test layers",

          body: "To prevent silent drift while rebuilding solely from black-box memory, automated tests protect every layer of the stack:",

          bullets: [
            "26 Angular / Vitest unit specs: Cover route guards (auth, guest, role), core services (auth, chat, demo-store, location, offline-queue, ride, unread-tracker, admin), and standalone feature components across S1–S10.",

            "6 Playwright E2E specs: Exercise welcome-and-auth, student-flow, driver-flow, parent-flow, admin-flow, and visual-screenshots to verify role journeys and UI reconstruction parity.",

            "Backend contract & Edge Function tests: Verify SQL/RLS rules (verify-sql-contracts.mjs) alongside Deno tests for shared CORS and push-notification Edge Functions (cors_test.ts, send-push/index_test.ts).",
          ],
        },

        {
          eyebrow: "04 · Security & Privacy Hardening",

          title:
            "Protecting minor location data at the PostgreSQL boundary",

          body: "Because RService tracks high school students, the rebuild enforces strict database-level guarantees across 17 ordered SQL migrations:",

          bullets: [
            "No public admin sign-up & row-locked capacity: complete_signup rejects admin roles (admin accounts come only from seed or the admin-users Edge Function), while join_service and admin_assign_student acquire FOR UPDATE locks on drivers before admitting students.",

            "Minimal, role-scoped minor location data: locations stores only the latest coordinate (no history table), with default-deny RLS restricting students to their assigned driver, drivers to assigned students and self, parents to approved children, and admins to all drivers.",

            "Explicit parent-link approval: Parents request links via a student's user_code; the student or an admin must approve before any child status or location becomes visible.",
          ],
        },

        {
          eyebrow: "05 · Outcome & Honest Scope",

          title:
            "A tribute rebuild preserving a 2023 milestone with clear v1 boundaries",

          body: "This reconstruction honours the original 2023 RSHS III research team and creators while upgrading the experience to Angular 22, Capacitor, and Supabase with automated test coverage. Billing, ETA/geofence alerts, emergency buttons, RFID attendance, and iOS builds are intentionally left out of v1 so core tracking, messaging, and privacy guarantees ship solidly first.",
        },
      ],

      takeaway:
        "Testing and rebuilding an application you only remember using—without a single line of its original source—forces true black-box discipline: every remembered screen, role boundary, and privacy rule must become an explicit, verified contract.",
    },
  },
]
