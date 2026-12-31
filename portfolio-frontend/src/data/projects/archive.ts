import type { ArchiveProject } from "./types"

import inkwellImage from "../../project-assets/archive/inkwell.png"

import meatLensImage from "../../project-assets/qa/meatlens-qa.png"

import scan2BorrowImage from "../../project-assets/qa/scan2borrow-qa.png"

import {
  meatLensAdvisor,
  meatLensPanel,
  meatLensTeam,
  meatLensTeamLabel,
} from "./meatlens-credits"

import myLightDrugstoreImage from "../../project-assets/archive/mylightdrugstore-qa.png"

import practicumVlogsiteImage from "../../project-assets/archive/practicum-vlogsite.jpg"

import snapBoothImage from "../../project-assets/archive/snapbooth.png"

import tahananImage from "../../project-assets/archive/tahanan.png"

import warOfDotsImage from "../../project-assets/archive/wod.png"

import warOfDotsCreditsImage from "../../project-assets/archive/wod-credits.jpg"

import warOfDotsDiscordProofImage from "../../project-assets/archive/wod-discord-proof.jpg"

import warOfDotsInitialImage from "../../project-assets/archive/wod-initial.jpg"

import examHubImage from "../../project-assets/swe/examhub-swe.jpg"

export const significantArchiveProjects: ArchiveProject[] = [
  {
    slug: "examhub-swe",

    title: "Project ExamHub",

    image: examHubImage,

    eyebrow: "Software engineering · Education",

    role: "Full-Stack Developer & QA",

    description:
      "An automated Exam Management System designed for modern classrooms, refactored into a domain-driven 4-microservice PHP 8.5 backend behind an Nginx API gateway with real-time monitoring, anti-cheat countermeasures, and student performance analytics. Created as the final requirement for Frontend and Backend Electives.",

    highlights: [
      "Refactored the backend into 4 coarse-grained DDD microservices (identity, assessment, analytics, integrity) behind an Nginx API gateway, paired with a Feature-Sliced Design React + TanStack + TypeScript SPA enforced by automated FSD boundary and source-size checks.",

      "Implemented split AES-256-GCM field encryption (AesGcmCrypto / EncryptedFieldDecoder), hybrid local HS256 JWT + REST session introspection, and ordered MySQL/MariaDB stored-routine migrations (app_001–app_029, logs_001–logs_007).",

      "Protected by 5 GitHub Actions workflows—running 13 backend microservice & MariaDB test suites, 20 numerical worker tests, FSD architecture checks, 16 Playwright E2E tests, dependency vulnerability audits, a 7-container Docker Compose smoke test, and GHCR / IBM Cloud Code Engine / Netlify / Render / Vercel deployment.",

      "Expanded ExamHub with Classical Test Theory reports, Rasch/2PL/3PL item calibration, and server-authoritative computerized adaptive testing with content balancing, exposure controls, session recovery, and measurement-precision reporting. In a synthetic 500-item Rasch benchmark, randomesque CAT measured 0.344 mean ability RMSE versus 0.415 for fixed-form; both averaged 30 items, so this run showed no test-length reduction.",
    ],

    tags: [
      "TypeScript",

      "React",

      "TanStack Router",

      "Playwright",

      "PHP 8.5",

      "Microservices",

      "Nginx",

      "MySQL / MariaDB",

      "Docker",

      "IBM Cloud Code Engine",

      "IRT",

      "Computerized Adaptive Testing",
    ],

    accent: "wine",

    repoUrl: "https://github.com/adriaanamd/ExamHub",

    extraLinks: [
      {
        label: "GitLab backup",
        url: "https://gitlab.com/Thalanas110/examhub-backup",
      },
    ],

    liveUrl: "https://examhub-ccs.netlify.app/",

    caseStudy: {
      track: "engineering",

      subtitle:
        "Containerized online examination platform with a 4-microservice PHP 8.5 backend, Nginx API gateway, FSD React SPA, and AES-256-GCM field encryption.",

      role: "Full-Stack Developer & QA",

      context: "Frontend & Backend Electives Final Project",

      focus:
        "4-Service DDD Architecture · Nginx Gateway · AES-256-GCM · IBM Cloud & Docker CI/CD",

      metrics: [
        {
          value: "4 Services",

          label:
            "Coarse-grained Identity, Assessment, Analytics, and Integrity PHP 8.5 services behind Nginx",
        },

        {
          value: "0.344 Ability RMSE",

          label:
            "Mean root-mean-square error between estimated and generated ability for randomesque CAT on 500 synthetic Rasch items (3 seeds × 200 students); fixed-form baseline: 0.415",
        },

        {
          value: "7 Containers",

          label:
            "Docker Compose stack (gateway, 4 services, jobs, frontend) with IBM Cloud Code Engine CD",
        },
      ],

      sections: [
        {
          eyebrow: "01 · The Problem",

          title:
            "Making digital classroom assessments fair, observable, and resilient",

          body: "Digital classroom exams often fail at one of two extremes: unmonitored browser forms where tab-switching and fullscreen exits go undetected, or rigid monoliths that tie hot-path HTTP requests to database seeding, log pruning, and inflexible accommodations. Project ExamHub was built—and subsequently decomposed into a coarse-grained microservice architecture—to enforce live anti-cheat violation tracking, strict server-side timing and accommodations, and fast cohort performance analytics.",
        },

        {
          eyebrow: "02 · System Architecture",

          title:
            "4-microservice PHP 8.5 backend behind an Nginx API gateway + FSD React SPA",

          body: "Guided by explicit Architecture Decision Records (ADRs 001–004), the platform isolates bounded contexts while preserving the relational MySQL/MariaDB database:",

          bullets: [
            "Backend Microservices & Shared Kernel: Splits Identity (auth, users, seed), Assessment (classes, exams, accommodations, results), Analytics (reports, data, docs), and Integrity (violations, logging, admin audit) over a shared kernel (Config, Database, Security, Http, Events, Runtime) and canonical GatewayRouteCatalog.",

            "Nginx API Gateway & Internal Isolation: Routes public /api/* traffic while blocking /internal/* and /api/internal/* externally with HTTP 403; internal calls require constant-time hash_equals() verification on X-Internal-Service-Token.",

            "Frontend SPA (React + TanStack + Vite): Organized under Feature-Sliced Design (FSD) with automated boundary and source-size gate scripts (check-fsd-boundaries.mjs, check-source-size.mjs) and a preserved MySQL/MariaDB stored-routine layer (app_001–app_029, logs_001–logs_007).",
          ],
        },

        {
          eyebrow: "03 · Security, Accommodations & Performance",

          title:
            "AES-256-GCM field encryption, hybrid JWT introspection, and hot-path cleanup",

          body: "Every workflow balances cryptographic data protection, role-based access control, and measurable runtime responsiveness:",

          bullets: [
            "Split AES-256-GCM encryption: Encrypts exam answers, feedback, PII, and accommodations via AesGcmCrypto and EncryptedFieldDecoder (keeping legacy gcmv1:... compatibility) without ever exposing APP_ENCRYPTION_KEY to the frontend.",

            "Hybrid JWT & Session Revocation: Rejects invalid or expired HS256 JWTs locally in under 1 ms before verifying active sessions via Identity's POST /internal/auth/introspect, alongside RBAC and object-level ownership checks.",

            "Hot-Path Decoupling & Accommodations: Moved database seeding and log retention out of HTTP request paths into dedicated CLI job containers (including a daily 00:00 UTC retention cron), dropping GET /api/health latency from 36.69 ms to 6.21 ms avg while enforcing per-student extraTimeMinutes, custom attemptLimits, and fullscreen anti-cheat policies.",
          ],
        },

        {
          eyebrow: "04 · CI/CD & Cloud Deployment",

          title:
            "5 GitHub Actions workflows with Docker Compose, IBM Cloud Code Engine, and Netlify",

          body: "Protected across five CI/CD workflows—Frontend CI (typecheck, FSD gates, build, and 16 Playwright E2E tests), Backend CI (13 suites against MariaDB 11.4 plus numerical worker tests), Docker Stack CI (7-container Compose health, 403 gateway isolation, and auth/summary smoke checks), Dependency Audit (Composer, npm, and Python vulnerability checks), and CD Publish & Deploy—publishing 7 container images to GHCR with automated deployment support for IBM Cloud Code Engine (public gateway, 4 private service apps, and batch/cron jobs), Netlify, Render, and Vercel.",
        },
      ],

      takeaway:
        "Good assessment software pairs strict server-side integrity—split AES-256-GCM encryption, fail-closed Nginx gateway boundaries, and enforced accommodations—with clean bounded contexts that scale cleanly from local XAMPP to containerized cloud runtimes.",
    },
  },
  {
    slug: "meatlens-qa",

    title: "MeatLens model acceptance",

    image: meatLensImage,

    eyebrow: "QA case study · Classification workflow",

    role: "Project Leader · QA & Acceptance Lead",

    description:
      "A structured acceptance pass for the inspection workflow, focused on input validation, classification confidence, and evidence around edge cases.",

    highlights: [
      "Enforced pre-scan DTI regulatory safety short-circuits, native camera blur rejection, and strict Pork-only specimen boundaries during Ikot Palengke wet-market trials.",

      "Built an on-demand AWS EC2 CPU training worker (CloudFormation, CloudFront HTTPS, Secrets Manager, Systems Manager & narrowly scoped IAM) with HMAC-signed AES-256-GCM encrypted dispatch from Render—plus a Google Colab bridge and authenticated offline ONNX model releases.",

      "Hardened private Supabase inspection image exports with signed downloads and storage path resolution, backed by a 4-sharded Playwright E2E suite (capped at 110s per shard) and Java 21 Android Gradle JVM/WebView gates in GitHub Actions.",

      "Built an in-app ground-truth recalibration hub that recalculates live Precision, Recall, Accuracy, and F1-Score, earning formal certification from the Olongapo City Veterinary Office.",
    ],

    tags: [
      "Exploratory QA",
      "Data validation",
      "Acceptance",
      "AWS EC2",
      "AWS CloudFront",
      "AWS CloudFormation",
      "AWS Secrets Manager",
      "AWS SSM",
    ],

    accent: "sage",

    repoUrl:
      "https://github.com/MeatLens-Freshness-Inspector/meatlens-application",

    repoLabel: "Main application",

    liveUrl: "https://meatlensv2.netlify.app",

    paperStatusNote: "Research paper: coming soon",

    extraLinks: [
      {
        label: "GitLab backup",
        url: "https://gitlab.com/Thalanas110/meatlens-application-backuop",
      },
      {
        label: "Main model training",
        url: "https://github.com/MeatLens-Freshness-Inspector/meatlens-training-1",
      },
      {
        label: "Secondary model training",
        url: "https://github.com/MeatLens-Freshness-Inspector/meatlens-training-2",
      },
    ],

    caseStudy: {
      track: "qa",

      team: meatLensTeam,

      teamLabel: meatLensTeamLabel,

      advisor: meatLensAdvisor,

      panel: meatLensPanel,

      subtitle:
        "Validating a 5-tier pork freshness CNN, pre-scan DTI compliance gates, and 4-sharded Playwright + Android CI pipelines.",

      role: "Project Leader · QA & Acceptance Lead",

      context:
        "Ikot Palengke Wet-Market Trials · Olongapo City Veterinary Office",

      focus: "Model Acceptance · 4-Shard Playwright CI · Blur & Scope Guards",

      metrics: [
        {
          value: "4 Shards",

          label:
            "Deterministic Playwright E2E lanes capped at 110s per shard in GitHub Actions",
        },

        {
          value: "5 Classes",

          label:
            "Veterinary-validated ground truth: Fresh, Acceptable, Not Fresh, Warning, Spoiled",
        },

        {
          value: "Java 21 + Web",

          label:
            "Path-aware CI gating React, Express/OpenCV, and Android Gradle JVM/WebView suites",
        },
      ],

      sections: [
        {
          eyebrow: "01 · Context & Risk",

          title:
            "Preventing bad captures, scope creep, and false confidence in wet-market inspections",

          body: "In field trials for Olongapo City's Ikot Palengke program, two major quality risks emerged: web-camera limitations producing blurry or poorly lit specimen photos, and scope ambiguity around non-pork samples or failed sanitation conditions that AI alone cannot judge.",
        },

        {
          eyebrow: "02 · Test Strategy & Coverage",

          title:
            "Multi-layered acceptance from regulatory pre-checks to sharded E2E and Android gates",

          body: "Acceptance testing spanned deterministic workflow rules, model ground-truth evaluation, and cross-platform CI:",

          bullets: [
            "4-Sharded Playwright E2E Suite: Split into fast pull-request critical journeys (test:e2e:critical) and 4 deterministic full-coverage shards (test:e2e:full --shard=1/4..4/4), each bounded by a strict 110-second global timeout.",

            "Android JVM & Instrumentation Gate: Added Gradle JVM architecture contracts (android/app/src/test) and ActivityScenario/WebView checks (android/app/src/androidTest) under Java 21.",

            "In-App Ground Truth Recalibration & Model Release: Built an Admin Datasets & Ground Truth workspace where manual inspector overrides immediately recalculate live Precision, Recall, Accuracy, and F1-Score—feeding signed private inspection image exports, an on-demand AWS EC2 training worker (CloudFormation, CloudFront HTTPS, SSM, Secrets Manager, and HMAC-signed AES-256-GCM payloads), and an authenticated offline ONNX release installer.",
          ],
        },

        {
          eyebrow: "03 · Edge Cases & Key Findings",

          title:
            "Hardening camera blur prevention, regulatory short-circuits, and specimen boundaries",

          body: "Field-informed QA passes drove four critical product revisions:",

          bullets: [
            "Pre-Scan Safety Short-Circuit: Verified that if any DTI compliance check (Stall Number, MIC proof, expiry date, storage, light color, or area cleanliness) is answered 'No', the app bypasses AI inference and immediately logs the inspection as spoiled.",

            "Native camera routing & blur rejection: Replaced constrained web-camera streams with native phone camera invocation and a blur-prevention algorithm to reject out-of-focus captures before analysis.",

            "Strict specimen delimitation: Enforced explicit Pork-only scope reminders and boundaries so beef, poultry, or fish samples are never misclassified under pork freshness weights.",
          ],
        },

        {
          eyebrow: "04 · Outcome & Release Confidence",

          title:
            "Certified by the Lead City Veterinarian for academic and field documentation",

          body: "Backed by formal certification from Dr. Joseph Arnold C. Lopez (Lead Veterinarian, Olongapo City Veterinary Office) and zero-vulnerability runtime/dependency gates (security:audit & security:runtime), MeatLens achieved full acceptance for its 5-level classification workflow.",
        },
      ],

      takeaway:
        "Model acceptance is more than a confusion matrix—it means guarding what enters the lens, short-circuiting when regulatory safety fails, and proving every path in CI.",
    },
  },

  {
    slug: "scan2borrow-qa",

    title: "Project Scan2Borrow",

    image: scan2BorrowImage,

    eyebrow: "System evolution · School library",

    role: "QA Architect & Co-Refactoring Engineer",

    description:
      "A school library platform rebuilt in stages: from sprawling procedural PHP to a feature-sliced vanilla frontend, then Angular, while the backend matured from a conventional modular monolith into a domain-driven modular monolith.",

    highlights: [
      "Evolved procedural PHP scripts into a 14-module domain-driven PHP modular monolith behind an Apache route gateway with normalized physical copy/barcode circulation models.",

      "Rebuilt duplicated pages into feature-owned vanilla ES modules and then an Angular 22 application with role guards while keeping the vanilla client as a separately tested compatibility surface.",

      "Protected across 142 PHPUnit test files, PHPStan Level 9 on a patched PHP runtime, 91 Angular specs, and 54 native Node contract tests.",
    ],

    tags: [
      "Angular 22",

      "TypeScript",

      "Vanilla JS (ESM)",

      "PHP 8.x",

      "PHPUnit",

      "PHPStan Level 9",

      "MySQL",

      "Modular Monolith",

      "Domain-Driven Design",
    ],

    accent: "sand",

    repoUrl: "https://github.com/adriaanamd/scan2borrow",

    extraLinks: [
      {
        label: "GitLab backup",
        url: "https://gitlab.com/Thalanas110/scan2borrow-backup",
      },
    ],

    caseStudy: {
      track: "qa",

      teamLabel: "Team · Project Scan2Borrow",

      team: [
        { name: "Adriaan Dimate", role: "Full-Stack Engineer" },
        {
          name: "Jenina Margaret Vargas",
          role: "Full-Stack Engineer",
          url: "https://jenina-portfolio.netlify.app/",
        },
      ],

      subtitle:
        "A staged modernization: legacy PHP to a domain-driven backend, and duplicated pages to feature-sliced vanilla JavaScript to Angular.",

      role: "QA Architect & Co-Refactoring Engineer",

      context: "School Library System · Collab with Jenina Margaret Vargas",

      focus:
        "14 Domain Modules · 91 Angular Specs · PHPStan Level 9",

      metrics: [
        {
          value: "14 Modules",

          label:
            "Domain-led PHP modules with application, infrastructure, and presentation boundaries",
        },

        {
          value: "3 Frontend Eras",

          label:
            "Legacy pages, feature-owned vanilla ES modules, and an Angular 22 application",
        },

        {
          value: "91 Specs",

          label:
            "Angular frontend spec files, alongside retained vanilla-client contract tests",
        },
      ],

      sections: [
        {
          eyebrow: "01 / Context & Risk",

          title:
            "Taking a procedural school library system out of script sprawl",

          body: "Developed in collaboration with Jenina Margaret Vargas for a school library, Project Scan2Borrow started with procedural PHP entry points mixing HTML, SQL, routing, and business rules, plus duplicated frontend trees. The application already handled real circulation, barcode scanning, and MySQL data, so the rebuild had to improve structure without losing those working flows.",
        },

        {
          eyebrow: "02 / Architecture Evolution",

          title:
            "From ordinary modular monolith to domain-driven modules, and from vanilla to Angular",

          body: "The architecture evolved in steps, with each stage keeping the school library's existing routes and MySQL behavior in view:",

          bullets: [
            "Backend progression: Replaced procedural root scripts with a conventional modular monolith, then organized the backend as 14 business modules including Identity, Catalog, Circulation, Reservations, Renewals, and Staff. Modules separate domain rules and repository ports from application use cases, infrastructure adapters, and HTTP presentation; a composition root wires them behind the Apache route gateway.",

            "Frontend progression: Replaced duplicated pages and scripts with feature-owned vanilla ES modules for auth, students, teachers, guests, and staff. The newer Angular 22 app carries those role surfaces in shared core services and lazy-loaded feature routes with role guards; the vanilla client remains available as a separately tested compatibility surface.",

            "Normalized circulation model: Separated catalog titles from individually barcoded physical copies, and checkout sessions from borrowed items. Reservations, renewals, and business audit events build on that model through ordered SQL upgrade scripts.",
          ],
        },

        {
          eyebrow: "03 / Test Strategy & Coverage",

          title:
            "Keeping backend rules and both frontend generations under test",

          body: "The current checks cover the domain backend, the Angular app, and the vanilla client that established frontend parity:",

          bullets: [
            "Backend quality gate: Runs 142 PHPUnit test files across routes, CSRF, authorization, circulation, and MySQL/SQLite contracts, then PHPStan Level 9 with strict rules on a patched PHP runtime.",

            "Frontend quality gate: Runs 91 Angular spec files and 54 native Node test files for the vanilla frontend, covering role routes, services, templates, and responsive behavior down to 290px.",

            "HTTP and circulation contracts: Route and browser smoke checks protect clean URLs, bulk borrowing, printable barcode batches, and per-book circulation reports.",
          ],
        },

        {
          eyebrow: "04 / Edge Cases & Key Findings",

          title:
            "Keeping security and circulation decisions in the backend",

          body: "Contract and authorization suites target the highest-risk security and operational paths across staff, borrower, and guest portals:",

          bullets: [
            "Fail-closed runtime and template access: Rejects PHP runtimes vulnerable to PHP2Shell at entrypoint startup. Apache blocks direct reads of protected HTML templates so pages pass through server-side session, role, and CSRF checks.",

            "Librarian-approved returns and aide scoping: Keeps return requests queued until staff approval frees a physical copy, restricts library aides from system-admin and irreversible actions, and stores printable barcode batches as immutable snapshots.",

            "Bounded recommendations and dual-channel OTPs: Caps search-based shelves at five available titles from the borrower's latest 20 searches, keeps profile changes in an approval queue, and supports Gmail SMTP or TextBee SMS for OTP delivery.",
          ],
        },

        {
          eyebrow: "05 / Outcome",

          title:
            "A domain-driven PHP backend with an Angular frontend",

          body: "Scan2Borrow's evolution is now clear: procedural PHP became a conventional modular monolith, then a domain-driven modular monolith; the frontend moved from duplicated scripts to vanilla ES modules and then Angular. The current PHP backend serves the same school workflows, with automated checks spanning backend behavior and both frontend generations.",
        },
      ],

      takeaway:
        "The rebuild happened in deliberate steps: establish module boundaries, give business domains ownership, then move the UI forward without discarding the library workflows that already worked.",
    },
  },

  {
    slug: "mylightdrugstore-qa",

    title: "MyLightDrugstore audit",

    image: myLightDrugstoreImage,

    eyebrow: "QA case study · Legacy system",

    role: "QA Auditor & Refactoring Engineer",

    description:
      "A structured pass through a legacy PHP application that is refactored by me, focused on critical transaction paths, data integrity, reproducible defects, and safe regression coverage.",

    highlights: [
      "Audited overlapping 2009–2012 procedural PHP scripts (MyLightDrugstore/ and pharmacy/) relying on removed mysql_* calls and repeated conf.php files before migrating to a Laravel /api/v1 modular monolith.",

      "Built 5 automated test suites (Unit, Architecture, FeatureFoundation, FeatureBusiness, FeatureTransport) backed by PHPStan Level 9 and PHP 8.5.12 PHP2Shell runtime hardening.",

      "Enforced atomic stock-lot/sale transactions, string-decimal money math, AES-256-GCM transport encryption, and X-Request-ID ULID error correlation.",
    ],

    tags: [
      "PHPUnit",

      "PHPStan",

      "Playwright",

      "Vitest",

      "PHP",

      "Laravel",

      "TypeScript",

      "React",

      "TanStack Start",

      "Tailwind CSS",

      "MySQL",

      "SQLite",
    ],

    accent: "sand",

    repoUrl: "https://github.com/adriaanamd/MyLightDrugstore",

    caseStudy: {
      track: "qa",

      subtitle:
        "Auditing a 2009–2012 legacy PHP pharmacy system and verifying its refactor into a PHPStan Level 9 Laravel modular monolith.",

      role: "QA Auditor & Refactoring Engineer",

      context: "2009–2012 Legacy PHP Audit → Laravel /api/v1 Refactor",

      focus:
        "Legacy Defect Audit · Atomic Stock/Sales · PHPStan Level 9 + 5 Test Suites",

      metrics: [
        {
          value: "Level 9",

          label:
            "PHPStan static analysis + 5 automated suites (Unit, Arch, Foundation, Business, Transport)",
        },

        {
          value: "2009–2012",

          label:
            "Legacy mysql_* procedural scripts audited across duplicated admin, staff & pharmacy folders",
        },

        {
          value: "AES + ULID",

          label:
            "Encrypted /api/v1 payloads, string-decimal currency, and req_ ULID error tracing",
        },
      ],

      sections: [
        {
          eyebrow: "01 · Context & Risk",

          title:
            "Untangling a 15-year-old pharmacy codebase with duplicated pages and removed mysql_* calls",

          body: "Originally written between 2009 and 2012, MyLightDrugstore existed as two overlapping procedural PHP copies (MyLightDrugstore/ with separate administrator/ and staff/ directories, and pharmacy/) relying on removed mysql_* functions and repeated conf.php files. Auditing the legacy behavior was essential to refactor it into a modern Laravel modular monolith + React FSD frontend without losing a single medicine lot or sales rule.",
        },

        {
          eyebrow: "02 · Test Strategy & Coverage",

          title:
            "Contract-first API specification paired with 5 CI test suites",

          body: "I audited every legacy screen and mapped its exact behavior into a formal /api/v1 contract (API-DOCS.md) across six strict domain modules (Identity, Catalog, Inventory, Sales, Users, Reporting):",

          bullets: [
            "5 Automated Test Suites: Built Unit, Architecture, FeatureFoundation, FeatureBusiness, and FeatureTransport test suites running against SQLite locally and MySQL 8 / MariaDB in CI.",

            "Static & Runtime Hardening: Enforced PHPStan Level 9 analysis and pinned CI to PHP 8.5.12, explicitly rejecting runtimes vulnerable to PHP2Shell (CVE-2026-109618 and CVE-2026-109619).",

            "Postman & Transport Contract Checks: Validated AES-256-GCM encrypted request/response envelopes (/transport/public-key + X-Transport-Key) and X-Request-ID ULID correlation headers.",
          ],
        },

        {
          eyebrow: "03 · Edge Cases & Key Findings",

          title:
            "Eliminating floating-point money drift, race conditions, and cross-table leakage",

          body: "The legacy audit and new architecture tests caught and prevented critical financial and inventory defects:",

          bullets: [
            "Atomic sale & stock-lot transactions: Ensured Sales calls Inventory's application service inside a single database transaction, returning explicit 409 insufficient_stock or idempotency_key_reused conflicts instead of partial writes.",

            "String-decimal money representation: Replaced floating-point currency math with exact decimal strings (e.g., '12.50') and rejected unknown fields or invalid enums with strict 422 validation_failed details.",

            "Zero schema leakage: Enforced architecture rules so modules never mutate each other's tables directly and 500 responses never leak SQL, stack traces, or internal column names.",
          ],
        },

        {
          eyebrow: "04 · Outcome & Release Confidence",

          title:
            "A 2009 family pharmacy system brought up to modern financial-grade QA standards",

          body: "What began as a fragile procedural PHP app with scattered conf.php credentials is now governed by a documented /api/v1 contract, encrypted transport, deterministic error codes, and blocking architecture and business test suites.",
        },
      ],

      takeaway:
        "Refactoring legacy software starts with respect for the original domain—auditing every quirk of the 2009 workflows first so the new modular monolith preserves what worked while eliminating everything that could corrupt the ledger.",
    },
  },

  {
    slug: "war-of-dots",

    title: "War of Dots landing page",

    image: warOfDotsImage,

    eyebrow: "Official Site Redesign & Beta QA · Game by TeaAndPython",

    role: "Website Designer & Beta QA Tester",

    description:
      'Redesigned and built the official warofdots.net landing page by December for TeaAndPython\'s minimalist RTS (game created by TeaAndPython)—plus live multiplayer beta QA and an official in-game credit ("Website Design: Thalanas").',

    highlights: [
      "Redesigned the unusable original website into a dark tactical landing page shipped by December for TeaAndPython's Steam release.",

      "Conducted live beta testing in real player environments under 200–400 concurrent players, authoring structured bug reports for unit interactions and UI/UX edge cases.",

      'Rebuilt warofdots.net in React, TanStack Start, and Tailwind CSS with creator permission, earning the in-game credit "Website Design: Thalanas" (codebase remains proprietary, so no source repo is linked).',
    ],

    tags: [
      "Live Beta QA",

      "200–400 Concurrent Players",

      "Defect Triage",

      "React",

      "TanStack Start",

      "Tailwind CSS",
    ],

    accent: "wine",

    liveUrl: "https://warofdots.net",

    caseStudy: {
      track: "engineering",

      subtitle:
        "Replacing an unusable initial page with a production-ready landing experience by December for TeaAndPython's minimalist RTS—alongside live beta QA at 200–400 concurrent players.",

      role: "Website Designer & Beta QA Tester",

      context: "warofdots.net Redesign & Beta QA (Game by TeaAndPython)",

      focus: "Before/After Landing Redesign · React + Tailwind · Live Beta QA",

      metrics: [
        {
          value: "Steam Launch",

          label:
            "Production-ready landing page shipped by December for TeaAndPython's free-to-play Steam release",
        },

        {
          value: "200–400",

          label:
            "Concurrent players during live multiplayer beta QA sessions and match stability checks",
        },

        {
          value: "Thalanas",

          label:
            'Officially credited in-game ("Website Design: Thalanas") for rebuilding warofdots.net',
        },
      ],

      sections: [
        {
          eyebrow: "01 · The Problem",

          title:
            "An initial site that was unusable and completely unfit for the game",

          body: "War of Dots is a sharp, tactical real-time strategy game created and published on Steam by TeaAndPython—yet its original website failed the most basic product job. Visitors were dropped onto a bright, raw map screenshot with oversized black display text stamped across the frontline, a cramped translucent top bar anchored by an off-theme mug icon, zero explanation of gameplay, and no clear call-to-action to download or play.",

          image: warOfDotsInitialImage,

          imageAlt:
            "Initial War of Dots website before the redesign, showing a bright map background, black title text over the frontline, and a cluttered top bar",

          imageCaption:
            "Before: The original landing page lacked visual hierarchy, readable contrast, game context, and a clear path to play.",
        },

        {
          eyebrow: "02 · Redesign & Architecture",

          title: "Shipping a production-ready Steam landing page by December",

          body: "While TeaAndPython developed the game itself, I received creator permission to scrap the original web layout and rebuild warofdots.net from scratch in React, TanStack Start, and Tailwind CSS—turning it into a dark, tactical landing page ready for Steam launch by December:",

          bullets: [
            "Tactical visual identity & contrast: Replaced the bright flat canvas with a darkened strategic map backdrop, bold gold stencil typography, and glowing red/blue dot accents true to the game's aesthetic.",

            "Clear above-the-fold conversion flow: Anchored the hero around the 'COMMAND. CONQUER. DOMINATE.' tagline, an 'OUT NOW!' status pill, a prominent 'Available on Steam' free-to-play button, and direct 'Learn More' and 'Join Discord' actions.",

            "Structured player onboarding: Organized navigation into About, Gameplay, How to Play, YouTube, and Discord so new players understand unit tactics before entering live matches.",
          ],
        },

        {
          eyebrow: "03 · Live Beta QA & Stability",

          title:
            "Validating unit behavior and UI edge cases under 200–400 concurrent players",

          body: "Alongside rebuilding the official web presence, I contributed live multiplayer quality assurance for the game across ongoing updates:",

          bullets: [
            "High-concurrency field testing: Tested live matches in real player environments with 200–400 concurrent players to verify match stability across releases.",

            "Reproducible defect reporting: Authored structured bug reports isolating tactical unit interaction defects, UI/UX inconsistencies, and edge-case failures.",
          ],
        },

        {
          eyebrow: "04 · Outcome & Proprietary Boundary",

          title:
            "Live on warofdots.net, supporting TeaAndPython's Steam release",

          body: 'The redesigned warofdots.net shipped on schedule for TeaAndPython\'s Steam release and earned the official in-game credit "Website Design: Thalanas". While the repository is publicly visible, the codebase remains proprietary—so live source code links are intentionally omitted here in favor of the production site at warofdots.net.',

          gallery: [
            {
              src: warOfDotsCreditsImage,

              alt: 'War of Dots in-game credits screen showing "Website Design: Thalanas"',

              caption:
                'In-game credits screen in War of Dots listing "Website Design: Thalanas".',
            },

            {
              src: warOfDotsDiscordProofImage,

              alt: "Official War of Dots Discord message from Thalanas verifying the in-game Website Design credit",

              caption:
                "Official War of Dots Discord verification tying the Thalanas contributor handle to the in-game credit.",
            },
          ],
        },
      ],

      takeaway:
        "A game's website is its first playable impression. Replacing an unusable prototype with tactical hierarchy, Steam onboarding, and live beta QA turned warofdots.net into a front door worthy of the game.",
    },
  },

  {
    slug: "inkwell",

    title: "Inkwell",

    image: inkwellImage,

    eyebrow: "Desktop & Android · Cryptographic PDF Signing",

    role: "Full-Stack Engineering & Vitest QA",

    description:
      "An offline-first PDF fill, sign, and PKI certificate signing application packaged for desktop (Electron) and Android (Capacitor) with local SQLite persistence and zero cloud data collection.",

    highlights: [
      "Implemented Adobe-style cryptographic PDF signing using password-protected .p12/.pfx certificates with detached CMS/PKCS#7 signatures.",

      "Built automatic signature and tamper verification on document reopen, locking signed fields read-only so later edits cannot overwrite signed revisions.",

      "Kept private keys, certificate chains, and passphrases strictly in memory during signing without persisting sensitive material.",
    ],

    tags: [
      "Electron",

      "Capacitor Android",

      "React 19",

      "TypeScript",

      "SQLite",

      "PKI / CMS-PKCS#7",

      "Vitest",
    ],

    accent: "wine",

    repoUrl: "https://github.com/adriaanamd/inkwell",

    liveUrl: "https://inkwell-pdf.netlify.app/",
  },

  {
    slug: "snapbooth",

    title: "Project SnapBooth",

    image: snapBoothImage,

    eyebrow: "Real-Time WebSockets & AR · Collaborative Photo Booth",

    role: "Full-Stack Engineering & Release QA",

    description:
      "A real-time collaborative web photo booth built in collaboration with Annah Claire M. Bongabong—combining WebSockets, REST APIs, synchronized capture, and client-side Augmented Reality facial landmark overlays so remote users can create shared photo strips together. Initially built as a personal project and later used as an academic output for Augmented and Virtual Reality.",

    highlights: [
      "Synchronized room phases, countdown timers, live camera capture, and accessory state across geographically separated clients over WebSockets and REST APIs.",

      "Engineered client-side facial landmark tracking and virtual accessory overlays with MediaPipe Tasks Vision and WebRTC Media Capture API, plus filters and custom downloadable photostrip layouts.",

      "Backed by 17 automated frontend and backend contract test suites validating room stores, capture pipelines, session isolation, and responsive mobile-to-desktop parity.",
    ],

    tags: [
      "React",

      "TypeScript",

      "TanStack Start",

      "Node.js",

      "Express 5",

      "WebSockets",

      "REST API",

      "WebRTC Media Capture API",

      "MediaPipe Vision",

      "Augmented Reality",

      "Netlify",

      "Contract Testing",
    ],

    accent: "sage",

    repoUrl: "https://github.com/adriaanamd/snapbooth",

    repoLabel: "Main repository",

    liveUrl: "https://snapbooth-main.netlify.app/",

    extraLinks: [
      {
        label: "Backend hosting repository",
        url: "https://github.com/prettyaciee/snapbooth-prod",
      },
    ],

    caseStudy: {
      track: "engineering",

      teamLabel: "Team · Project SnapBooth",

      team: [
        {
          name: "Adriaan Dimate",
          role: "Co-Creator & Full-Stack Engineer",
        },
        {
          name: "Annah Claire M. Bongabong",
          role: "Co-Creator & Full-Stack Engineer",
          url: "https://annahportfolio.netlify.app/",
        },
      ],

      subtitle:
        "Real-Time Collaborative Photo Booth with Augmented Reality — enabling geographically separated users to capture synchronized photostrips and AR overlays together in the browser.",

      role: "Full-Stack Engineering & Release QA",

      context:
        "Collab with Annah Claire M. Bongabong · Augmented & Virtual Reality Output",

      focus: "Hybrid WebSockets + REST · Client-Side AR · Synchronized Capture",

      metrics: [
        {
          value: "WebSockets + REST",

          label:
            "Hybrid communication architecture synchronizing room state and capture triggers across remote clients",
        },

        {
          value: "Client AR",

          label:
            "Browser-side facial landmark tracking, virtual accessories, filters, and photostrip rendering",
        },

        {
          value: "17 Suites",

          label:
            "Automated frontend and backend contract tests validating room isolation, capture flows, and layout parity",
        },
      ],

      sections: [
        {
          eyebrow: "01 · Project Overview & Challenge",

          title:
            "Bringing shared photo booth sessions to geographically separated users",

          body: "Traditional digital photo booth applications operate on a single device, limiting participation to people physically standing in the same place. Developed initially as a personal collaborative project with Annah Claire M. Bongabong and later utilized as an academic output for Augmented and Virtual Reality, SnapBooth tackles the challenge of letting remote users share a live browser session with synchronized state, isolated rooms, responsive camera interactions, and consistent image processing.",
        },

        {
          eyebrow: "02 · Solution & Technical Architecture",

          title:
            "Hybrid WebSocket and REST coordination paired with client-side AR processing",

          body: "SnapBooth pairs a React and TanStack Start frontend with a Node.js (Express 5) backend designed for low-latency session coordination and minimal server compute overhead:",

          bullets: [
            "Hybrid WebSocket + REST Communication: WebSockets drive continuous state synchronization—room phases, countdown timers, capture triggers, and accessory changes—while REST APIs handle conventional request-response operations.",

            "Room-Based Session Isolation: A unique code-based room management system creates and isolates concurrent collaborative sessions so independent groups never interfere with one another.",

            "Client-Side Camera & AR Pipeline: Camera capture via the WebRTC Media Capture API, facial landmark tracking via MediaPipe Vision, and image compositing all run in the browser to keep server computational overhead low.",
          ],
        },

        {
          eyebrow: "03 · Key Features",

          title:
            "Real-time collaboration, AR overlays, and custom photostrip composition",

          body: "Every workflow was built so remote participants experience a cohesive, responsive booth across desktop and mobile browsers:",

          bullets: [
            "Real-Time Collaboration & Synchronized Capture: Coordinates live session state and timed shutter capture across connected clients so remote participants pose and shoot together.",

            "Augmented Reality Overlays: Applies virtual accessories anchored to real-time facial landmark tracking directly over the live camera feed.",

            "Image Processing & Photostrip Generation: Supports photographic filters, multi-frame image composition, and downloadable photostrip layouts across desktop and mobile viewports.",
          ],
        },

        {
          eyebrow: "04 · Engineering Challenges",

          title:
            "Taming network latency, browser camera quirks, and real-time AR responsiveness",

          body: "Delivering synchronized camera and AR workflows inside standard web browsers required solving six intertwined engineering problems:",

          bullets: [
            "State consistency & latency-resilient capture: Keeping room state aligned across geographically separated clients and coordinating synchronized shutter triggers despite network latency.",

            "Browser camera permissions & compatibility: Handling varying Media Capture API permission flows, aspect ratios, and camera constraints across desktop and mobile devices.",

            "Stable AR tracking & frontend performance: Maintaining steady facial landmark tracking and accessory alignment while balancing real-time image processing with smooth UI responsiveness and strict concurrent session isolation.",
          ],
        },

        {
          eyebrow: "05 · Project Outcome",

          title:
            "Publicly deployed on Netlify and reusable as an AR camera foundation",

          body: "Deployed live on Netlify and backed by 17 automated frontend and backend contract test suites, SnapBooth demonstrates the practical integration of real-time web communication, isolated collaborative sessions, browser-based image processing, and augmented reality—establishing a reusable technical foundation for future camera-based and AR applications.",
        },
      ],

      takeaway:
        "Combining hybrid WebSocket + REST coordination with client-side AR keeps remote photo booth sessions responsive, scalable, and personal—turning distance into a shared creative experience.",
    },
  },

  {
    slug: "tahanan",

    title: "Tahanan",

    image: tahananImage,

    eyebrow: "Progressive Web App · Android · Realtime & RLS",

    role: "Full-Stack Engineering & Playwright E2E",

    description:
      "A private everyday-life PWA and Capacitor Android application built as a shared digital home for two partners—combining daily check-ins, shared calendars, tasks, health notes, and emergency SOS alerts.",

    highlights: [
      "Architected private partner workspaces backed by Supabase Auth, PostgreSQL Row-Level Security (RLS), and Realtime synchronization.",

      "Built emergency SOS alert workflows with Leaflet geolocation alongside offline-capable local SQLite and Android push notifications.",

      "Verified critical authentication, shared state, and mobile workflows with Playwright end-to-end tests.",
    ],

    tags: [
      "React 19",

      "TypeScript",

      "Supabase Realtime & RLS",

      "Capacitor",

      "Leaflet",

      "Playwright",
    ],

    accent: "sand",

    repoUrl: "https://github.com/adriaanamd/tahanan",

    liveUrl: "https://tahanan-drab.vercel.app/",
  },

  {
    slug: "practicum-vlogsite",

    title: "CSP131 Practicum Vlogsite",

    image: practicumVlogsiteImage,

    eyebrow: "Where It All Began · Full-Stack Web Application",

    role: "Solo Software Developer",

    description:
      "A full-stack blogging and content management platform built to document my CS Practicum 1 experience. My first independently developed application, rebuilt across three architectures: vanilla JavaScript, React, and Next.js.",

    highlights: [
      "Built a custom CMS with an admin dashboard, YouTube and cover-image embeds, post reactions, comments with moderation, activity logging, and visitor analytics.",

      "Modernized it twice: vanilla JS with Express in July 2025, React with Supabase and Row Level Security in March 2026, then server-rendered Next.js in December 2026.",

      "Added Vitest, React Testing Library, and Playwright coverage during the modernization, while preserving the original practicum content across all three stacks.",
    ],

    tags: [
      "Next.js",

      "React",

      "TypeScript",

      "Supabase",

      "PostgreSQL",

      "Tailwind CSS",

      "Vitest",

      "Playwright",
    ],

    accent: "sage",

    repoUrl: "https://github.com/adriaanamd/ojtblogsitenew",

    repoLabel: "Modernized source code",

    liveUrl: "https://practicumoneblogsite.vercel.app/",

    extraLinks: [
      {
        label: "Original source code",
        url: "https://github.com/zionren/OJTblogsite",
      },
      {
        label: "Original live site",
        url: "https://oldpracticumoneblogsite.vercel.app/",
      },
    ],

    caseStudy: {
      track: "engineering",

      subtitle:
        "My first independently built application, evolved from vanilla JavaScript and Express into a React and Supabase system, then a server-rendered Next.js platform.",

      role: "Solo Software Developer",

      context: "CS Practicum 1 · July - August 2025",

      focus:
        "Full-Stack Foundations · Three Architectures · Legacy Modernization",

      metrics: [
        {
          value: "3 Versions",

          label:
            "Vanilla JS and Express, React and Supabase, then Next.js with server-side rendering",
        },

        {
          value: "RLS",

          label:
            "Supabase Row Level Security protecting administrative operations at the database level",
        },

        {
          value: "Vitest + Playwright",

          label:
            "Unit, component, and end-to-end testing introduced during the modernization",
        },
      ],

      sections: [
        {
          eyebrow: "01 · The Problem",

          title:
            "Video and a written report had no home for practicum experiences",

          body: "CS Practicum 1 required video documentation and a written narrative report. Both met the requirement, but neither gave me a centralized, interactive place for entries, multimedia, and reflections. I wanted an independently managed platform with a readable public experience, administrative control, and visitor engagement.",
        },

        {
          eyebrow: "02 · The Solution",

          title: "A custom CMS instead of an off-the-shelf blogging platform",

          body: "I built the platform myself to get hands-on experience in frontend, backend, database, authentication, and production deployment.",

          bullets: [
            "Content management: create, edit, publish, pin, and organize entries, with search and pagination for readers.",

            "Multimedia: embedded YouTube videos, cover images, and formatted written content.",

            "Engagement and analytics: reactions, comments with moderation, page views, video playback, and content performance.",

            "Administration: a dashboard, activity logging, and authenticated access backed by database-level authorization.",

            "Responsive design with light and dark themes across desktop and mobile.",
          ],
        },

        {
          eyebrow: "03 · Architectural Evolution",

          title:
            "Three major iterations, each reflecting where I was as an engineer",

          body: "Each version kept the practicum content and existing features while replacing the underlying architecture:",

          bullets: [
            "Version 1 (July 2025): HTML, CSS, and JavaScript with a Node.js, Express, and PostgreSQL backend, JWT authentication, and Chart.js analytics.",

            "Version 2 (March 2026): React, TypeScript, and Vite with Supabase replacing the Express backend, adding reusable UI components, Row Level Security, and automated testing.",

            "Version 3 (December 2026): migration to a unified Next.js full-stack architecture with server-side rendering, framework-native routing, server-side data management, and a clearer client and server split.",
          ],
        },

        {
          eyebrow: "04 · Engineering Challenges",

          title:
            "Integration, production parity, security, and backward compatibility",

          body: "Building the first version taught me where local development and production diverge, and later versions taught me how to modernize without losing history:",

          bullets: [
            "Full-stack integration: connecting the interface, backend services, authentication, and persistent storage for the first time.",

            "Production deployment: resolving routing, environment configuration, cross-origin requests, and authentication initialization issues.",

            "Security: moving from basic protection to improved authentication, input validation, database-level authorization, and vulnerability remediation.",

            "Backward compatibility: preserving the original practicum posts and features while swapping the underlying stack.",
          ],
        },

        {
          eyebrow: "05 · Quality Assurance",

          title: "My later QA experience, applied to my earliest project",

          body: "The later versions use Vitest and React Testing Library for unit and component tests, Playwright for end-to-end checks of administrative and public features, security vulnerability assessment, and regression testing during the architecture migrations.",
        },
      ],

      takeaway:
        "It is not my most complex or accomplished system. It is the project that started everything, and revisiting it let me measure how far my engineering has come.",
    },
  },
]
