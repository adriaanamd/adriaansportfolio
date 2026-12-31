import type { FeaturedProject } from "../types"
import zippoImage from "../../../project-assets/archive/zippo.jpg"
import mathVentureImage from "../../../project-assets/swe/mathventure-swe.png"
import meatLensImage from "../../../project-assets/swe/meatlens-swe.png"
import {
  meatLensAdvisor,
  meatLensPanel,
  meatLensTeam,
  meatLensTeamLabel,
} from "../meatlens-credits"

export const engineeringFeaturedProjects: FeaturedProject[] = [
  {
    slug: "zippo",
    title: "Project Zippo",
    image: zippoImage,
    eyebrow: "Software engineering · Intelligent Gifting & Delivery",
    description:
      "An intelligent local gifting and scheduled Cash-on-Delivery (COD) marketplace for Olongapo City and Zambales—combining a 3-module constraint-satisfaction, pgvector recommendation, and VRPTW dispatch pipeline across Next.js 16, a 3-service FastAPI backend behind Caddy, PostgreSQL 17, and AWS Lightsail + S3.",
    tags: [
      "Next.js",
      "FastAPI",
      "Microservices",
      "PostgreSQL",
      "PostGIS",
      "pgvector",
      "Caddy",
      "AWS Lightsail",
      "Amazon S3",
      "Docker",
      "TypeScript",
      "Python",
      "Tailwind CSS",
    ],
    link: "https://github.com/adriaanamd/zippo",
    linkLabel: "New repository",
    liveDemo: "https://zippo-ecru.vercel.app/",
    liveLabel: "Live site",
    extraLinks: [
      {
        label: "Old site (prototype)",
        url: "https://zippo-five.vercel.app/",
      },
      {
        label: "Old repository",
        url: "https://github.com/adriaanamd/zippo-old",
      },
    ],
    accent: "wine",
    caseStudy: {
      track: "engineering",
      team: [
        { name: "Jennylyn Amplogio", role: "CEO" },
        { name: "Mac Elroy Badar", role: "COO" },
        { name: "Adriaan Dimate", role: "CTO" },
        { name: "Chrysler Ivan Cacpal", role: "CFO" },
        { name: "John Christian Boluntate", role: "CMO" },
        { name: "Vincent Theodore Batallones", role: "Head of Design" },
      ],
      advisor: { name: "Michael John S. Rivera, MBAn", role: "Professor" },
      subtitle:
        '"Zip your pick. We make it quick." — Evolving an intelligent local gifting and scheduled COD delivery platform for Olongapo City from a CSP323 capstone into a 3-service FastAPI microservice architecture with Caddy, PostgreSQL 17, and AWS Lightsail + S3.',
      role: "CTO & Lead Systems Architect (AM-03)",
      context:
        "CSP323 Intelligent Systems (Gordon College) → Zippo V2 Rebuild",
      focus:
        "M1/M2/M3 Pipeline · 3-Service FastAPI + Caddy · Lightsail + S3 · COD Ledger",
      metrics: [
        {
          value: "3 Services",
          label:
            "Physically split core-api, mobility-api, and worker packages with isolated Postgres schemas & roles",
        },
        {
          value: "0 Violations",
          label:
            "Hard price ≤ budget invariant enforced in SQL and verified across 100k randomized test cases",
        },
        {
          value: "33 Suites",
          label:
            "Automated pytest suites covering unit, API, E2E harness, 100k invariants, CloudFormation & infra",
        },
      ],
      sections: [
        {
          eyebrow: "01 · Context & Market Gap",
          title:
            "Solving Olongapo City's gifting, budget, and local vendor gap",
          body: "General-purpose couriers like Grab and Lalamove handle parcel transport in Olongapo City, but offer zero gift intelligence, personalization, or local catalog curation—leaving buyers to figure out what to give and where to source it before booking delivery. Meanwhile, Metro Manila platforms like Pickaroo focus on luxury merchants, overlooking students, families, professionals, and corporate buyers across everyday budgets as well as independent bakeries, pasalubong shops, and small food producers in Zambales. Originating as Group AM-03's CSP323 Intelligent Systems capstone at Gordon College and now rebuilt as Zippo V2, the platform pairs intelligent gift decision support with scheduled local fulfillment under a warm burgundy editorial storefront.",
        },
        {
          eyebrow: "02 · The 3-Module Intelligent Pipeline",
          title:
            "Sequential M1 → M2 → M3 decisioning with fairness and promise-time guards",
          body: "Because personalization depends on budget-viable stock and dispatch depends on confirmed orders, Zippo runs a traceable sequential pipeline inside mobility-api with strict invariants and documented fallbacks:",
          bullets: [
            "M1 — Gift Intelligence Filter (Weighted Scoring, O(N)): Runs SQL-first indexed predicates in PostgreSQL followed by configurable soft scoring across occasion, recipient profile (age band, gender, relationship), tier fit, freshness, and a local Zambales vendor bonus (+0.15 in prototype). Strictly enforces price ≤ budget_max with zero violations, relaxing only occasion or recipient soft criteria if fewer than three items qualify.",
            "M2 — Personalized Recommendation Engine (Content-Based Filtering, O(N×F)): Uses cosine similarity via pgvector HNSW between item feature vectors and request/user preference vectors so recommendations work from Day 1 without collaborative cold-start history. Enforces a fairness layer—spanning at least 2 categories and 2 vendors in the top 3 picks, exposure balancing, and a 10% exploration slot—to prevent popularity bias against smaller local shops.",
            "M3 — Delivery Optimizer (VRPTW Heuristic, O(D²)): Adapts Greedy Nearest Neighbor with hard delivery time-window and rider capacity constraints. Reframed for production from a theoretical 'zero late deliveries' claim to a promise-time feasibility check (quoting only deliverable slots via TravelTimeProvider road ETAs), 45-second cascading rider offers, and a 60-second background late-risk monitor.",
          ],
        },
        {
          eyebrow: "03 · V2 Microservice & AWS Architecture",
          title:
            "Physical 3-service FastAPI split behind Caddy, PostgreSQL 17, and Lightsail + S3",
          body: "Replacing the legacy modular monolith, Zippo V2 runs independently packaged Python services with zero cross-service imports, paired with a Next.js 16 storefront on Vercel (sin1) and a cost-conscious AWS production stack:",
          bullets: [
            "Next.js 16 (App Router) + React 19: Serves buyer, vendor, rider, and admin route groups with TypeScript strict mode, Tailwind CSS v4, Leaflet maps, and a server-side API proxy that injects ZIPPO_API_KEY without exposing backend secrets to the browser.",
            "3-Service FastAPI + Caddy Gateway: Splits domains into core-api (:8001 — identity, catalog, orders, cash, admin), mobility-api (:8002 — intelligence M1–M3, dispatch), and worker (notifications, outbox relay, expiry/late-risk sweeps). Caddy 2.11 handles short-lived Let's Encrypt ACME IP TLS certificates and blocks /internal/* publicly with HTTP 403 while internal calls require constant-time X-Internal-Service-Key verification.",
            "Isolated PostgreSQL 17 Schemas & Outbox: Keeps PostGIS, pgvector, and Alembic migrations (0001–0007) on one Postgres 17 instance partitioned into core, mobility, and worker schemas with least-privilege roles (zippo_core, zippo_mobility, zippo_worker). Domain events drain from worker.outbox_events via FOR UPDATE SKIP LOCKED—avoiding Redis or RabbitMQ memory overhead.",
            "AWS Lightsail + Private S3 & CI Gates: Packages the full stack via Docker Compose for a $7/mo Lightsail VM (1 GB RAM, 2 GB swap) with uploads stored in a CloudFormation-managed private S3 bucket (AES-256, 180-day expiry, prefix-scoped IAM user) and AWS Budgets alerts. GitHub Actions runs ruff, 33 pytest suites (including AWS template and microservice config checks), and Compose/shell validation.",
          ],
        },
        {
          eyebrow: "04 · COD Operations, Security & Governance",
          title:
            "Double-entry Cash on Delivery (COD), least-privilege isolation, and honest scope",
          body: "Because v1 operates 100% Cash on Delivery with no payment gateway, Zippo treats cash reconciliation, security boundaries, and Philippine Data Privacy Act (RA 10173) compliance as core engineering requirements:",
          bullets: [
            "Double-Entry COD Cash Ledger: Models buyer-at-drop-off, pay-first pre-pickup collection, and recipient-pays flows in integer centavos (bigint) with a balanced ledger, ₱5,000 rider cash carry caps, end-of-shift remittance checks, OTP verification, and repeat-refusal strike limits.",
            "Hardened Auth & Privacy Controls: Removed hardcoded demo login flows from the client, enforces Argon2id password/OTP hashing with rotating refresh tokens, restricts live rider coordinates to post-pickup active jobs, masks precise recipient addresses post-delivery, and audits every admin action.",
            "Honest Scope & Verification: Documents prototype limitations—synthetic catalog/role data, single-VM availability, and single-snapshot SSE handlers—while enforcing automated tests for the 100k-request M1 budget invariant, Caddy route blocking, per-service schema boundaries, and private S3 IAM policies.",
          ],
        },
      ],
      takeaway:
        "Intelligent systems in local commerce succeed when algorithmic fairness, strict budget invariants, and right-sized production engineering—physically isolated FastAPI services, least-privilege PostgreSQL schemas, Caddy TLS, and a $7/mo Lightsail + S3 footprint—work together without unnecessary infrastructure bloat.",
    },
  },
  {
    slug: "meatlens-swe",
    title: "Project MeatLens",
    image: meatLensImage,
    eyebrow: "Software engineering · Thesis",
    description:
      "A freshness inspection platform designed to help users scan and assess meat, built for meat inspectors of DTI-Zambales, the National Meat Inspection Service, and the Olongapo City Veterinary Office. An active thesis project joining a practical interface with classification workflows.",
    tags: [
      "TypeScript",
      "React",
      "Vite",
      "Tailwind CSS",
      "Express.js",
      "Supabase",
      "Deno",
      "PostgreSQL",
      "SQLite",
      "Capacitor",
      "ONNX Runtime Web",
      "AWS EC2",
      "AWS CloudFront",
      "AWS CloudFormation",
      "AWS Secrets Manager",
      "AWS SSM",
      "AWS IAM",
      "Playwright",
      "MobileNetV3-Small",
      "TensorFlow",
    ],
    link: "https://github.com/MeatLens-Freshness-Inspector/meatlens-application",
    linkLabel: "Main application",
    liveDemo: "https://meatlensv2.netlify.app",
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
    accent: "sage",
    caseStudy: {
      track: "engineering",
      team: meatLensTeam,
      teamLabel: meatLensTeamLabel,
      advisor: meatLensAdvisor,
      panel: meatLensPanel,
      subtitle:
        "CNN-based pork meat freshness classification and decision-support system for the Ikot Palengke program in Olongapo wet markets.",
      role: "Project Leader & Lead Software Engineer",
      context: "BSCS Thesis · DTI-Zambales, NMIS & Olongapo City Vet Office",
      focus:
        "MobileNetV3-Small CNN · AWS EC2 Training Worker · Offline Model Releases",
      metrics: [
        {
          value: "5 Levels",
          label:
            "Veterinary-certified pork classes: Fresh, Acceptable, Not Fresh, Warning, Spoiled",
        },
        {
          value: "DTI + Vet",
          label:
            "Built for the Ikot Palengke program with DTI & Olongapo City Veterinary Office",
        },
        {
          value: "AES + RSA",
          label:
            "Per-request AES-256-GCM encrypted API payloads with RSA key wrapping",
        },
      ],
      sections: [
        {
          eyebrow: "01 · The Problem",
          title:
            "Image-guided decision support for wet-market inspectors in the Ikot Palengke program",
          body: "During Olongapo City's Ikot Palengke market inspections, field personnel from DTI-Zambales, NMIS, and the Olongapo City Veterinary Office evaluate pork stalls under tight time constraints and variable market lighting. MeatLens was built to pair CNN-based visual freshness screening with mandatory regulatory compliance logging and official veterinary reporting.",
        },
        {
          eyebrow: "02 · System Architecture",
          title:
            "Monorepo across React, Express/OpenCV, Supabase, and an Android shell",
          body: "The platform joins computer-vision inference with hardened API transport and field-ready mobile ergonomics:",
          bullets: [
            "Vision & capture pipeline: Runs exported MobileNetV3-Small ONNX weights (trained in meatlens-training-1 as the main model, paired with secondary/calibration pipelines in meatlens-training-2) client-side via ONNX Runtime Web alongside OpenCV.js/Sharp image checks and native phone camera routing with blur rejection.",
            "Encrypted API boundary: Frontend clients encrypt request bodies using fresh per-request AES-256-GCM keys wrapped with the backend's RSA public key (TRANSPORT_RSA_PRIVATE_KEY); private Supabase inspection image exports use signed downloads and storage path resolution.",
            "On-demand AWS EC2 training worker & CloudFront HTTPS: Provisions an Ubuntu 22.04 m7i-flex.large CPU trainer (2 vCPU, 8 GiB RAM, encrypted 100 GiB gp3 EBS, IMDSv2 required) in ap-southeast-1 via AWS CloudFormation with no SSH keys or inbound SSH rules. AWS CloudFront fronts worker port 8090 (restricted to managed prefix list pl-31a34658), AWS Systems Manager (SSM) handles headless bootstrap and start/stop lifecycle (updating origin DNS automatically), and AWS Secrets Manager + a narrowly scoped IAM role provide the shared HMAC key for AES-256-GCM encrypted backend-to-worker dispatch (paired with an optional Google Colab notebook bridge).",
            "Live ground-truth retraining & offline model release hub: Includes an Admin Developer Settings workspace where updating manual ground-truth classifications recalculates live Accuracy, Precision, Recall, and F1-Score, exports training datasets, and releases trained ONNX models through an authenticated release catalog so inspectors can install them locally for offline inference with per-user persistence.",
          ],
        },
        {
          eyebrow: "03 · Core Features & Engineering",
          title:
            "Pre-scan regulatory gates, GPS redundancy, and veterinary report generation",
          body: "Shaped directly by feedback from veterinary experts and field inspectors, MeatLens enforces real regulatory protocol before AI ever runs:",
          bullets: [
            "Pre-Scan Safety Protocol: Requires Stall Number, Meat Inspection Certificate (MIC) proof, expiry date, storage check, light color check, and sanitation check before opening the camera—any safety item marked 'No' skips AI and records the inspection as spoiled.",
            "GPS + manual market tracking: Captures GPS coordinates alongside manual market selection for verifiable inspection audit trails.",
            "Role-based administrative reports: Generates official City Veterinary Office overview reports with total inspections, average confidence, spoiled rates, and deviation tracking.",
          ],
        },
        {
          eyebrow: "04 · Impact & Quality Built-In",
          title:
            "Certified by the City Veterinary Office and guarded by multi-lane CI",
          body: "Formally reviewed and certified by Lead Veterinarian Dr. Joseph Arnold C. Lopez of the Olongapo City Veterinary Office, the codebase is protected by path-aware GitHub Actions CI running unit/integration suites, Java 21 Android JVM/instrumentation checks, and 4-sharded Playwright E2E gates.",
        },
      ],
      takeaway:
        "In public-health software, AI is decision support—not a replacement for the inspector. Enforcing regulatory checklists before the camera opens keeps human authority and food safety first.",
    },
  },
  {
    slug: "mathventure-swe",
    title: "Project MathVenture",
    image: mathVentureImage,
    eyebrow: "Software Engineering · Educational Technology",
    description:
      "An interactive mathematics learning platform for kindergarten pupils, combining gamified activities, classroom management, and offline-first functionality to support engaging and accessible learning.",
    tags: [
      "TypeScript",
      "Vitest",
      "React",
      "Tanstack Start",
      "Supabase",
      "Deno",
      "PostgreSQL",
      "IndexedDB",
      "SQLite",
    ],
    link: "https://github.com/adriaanamd/mathventure",
    linkLabel: "Main repository",
    liveDemo: "https://mathventureprototype1.netlify.app/",
    extraLinks: [
      {
        label: "Collaborator repo",
        url: "https://github.com/dmjm99125/mathventurev2",
      },
    ],
    accent: "sand",
    caseStudy: {
      track: "engineering",
      subtitle:
        "Addressing early numeracy and DepEd curriculum sequencing gaps in the Philippines through 9 offline-first, gamified kindergarten math modules.",
      role: "Lead Software Engineer & Test Architect",
      context:
        "Backed by 'Counting the Uncounted' ECEd Research · New Cabalan Elementary School",
      focus: "9 DepEd Numeracy Modules · SQLite OPFS / Tauri Offline Sync",
      metrics: [
        {
          value: "9 Modules",
          label:
            "Targeted games built around DepEd kindergarten competencies including Sequencing",
        },
        {
          value: "42 Pupils",
          label:
            "Grounded in empirical pre/post-test research at New Cabalan Elementary School",
        },
        {
          value: "7-Day Lease",
          label:
            "Full offline classroom operation via SQLite WASM (OPFS), IndexedDB & Windows Tauri",
        },
      ],
      sections: [
        {
          eyebrow: "01 · The Problem",
          title:
            "Filipino kids struggle with early math instruction—and sequencing takes one of the worst direct hits",
          body: "With 84% of Filipino 15-year-olds scoring below minimum math proficiency in PISA 2022, the root starts in early childhood—where unaddressed gaps compound over time ('the Matthew Effect'). Across the DepEd kindergarten curriculum (MATATAG MELCs), children struggle heavily to understand standard math instruction, and sequencing—ordering by size/length, identifying before/after/between, and arranging least-to-greatest—is one of the hardest-hit competencies. At the same time, public elementary classrooms rarely have reliable internet for cloud-only edtech tools.",
        },
        {
          eyebrow: "02 · System Architecture",
          title:
            "True offline-first classroom operation across Web PWA (SQLite OPFS) and Windows Tauri",
          body: "MathVenture was engineered so a teacher can log in once online, download the classroom pack, and run an entire class without internet on a sliding 7-day offline lease:",
          bullets: [
            "Dual-runtime local persistence: Uses SQLite WASM in OPFS (behind a worker boundary) with automatic fallback to a durable IndexedDB adapter on the web PWA, and native SQLite (mathventure-app.sqlite3) via a Rust-managed atomic transaction bridge on Windows Tauri.",
            "Dependency-ordered outbox sync: Local class creation, roster switches, assignments, quiz checkpoints, and attempts queue in a durable outbox and reconcile with Supabase (PostgreSQL + Deno Edge Functions) via 'Sync now' when coverage returns.",
            "Security & privacy: Stores only a salted password verifier locally (never raw passwords) and routes cloud traffic exclusively through HTTPS Supabase Edge Functions.",
          ],
        },
        {
          eyebrow: "03 · Core Features & Engineering",
          title:
            "Conceived around 9 interactive learning modules and localized Filipino context",
          body: "Anchored on Clements and Sarama's Learning Trajectories Approach and revised directly with early childhood educators, the platform features 9 dedicated student modules alongside a Teacher Control Panel:",
          bullets: [
            "The 9 Core Modules: (1) Sequencing & Pattern Completion (with Alpabasa video integration), (2) Numbers & Counting (1–20 correspondence), (3) Addition (scaffolded 1–5 sums up to 10), (4) Subtraction (minuends up to 7), (5) Comparison, (6) Clock & Time Reading, (7) Colors, (8) Shapes (localized everyday objects: bilog, parisukat, tatsulok, oval), and (9) Measurement—plus unrestricted Free Play.",
            "Strict pedagogical guardrails: Enforces exact attempt counts, immediate audio-visual celebration feedback, and explicit 'Repeat Game' / 'Skip or Next Game' controls tailored for 5-to-6-year-old learners.",
            "Teacher Control Panel: Multi-section classroom management, custom quiz assignments, cached student switching, and Recharts mastery analytics.",
          ],
        },
        {
          eyebrow: "04 · Impact & Quality Built-In",
          title:
            "Backed by empirical research and multi-runtime CI quality gates",
          body: "Paired with the Gordon College ECEd research study 'Counting the Uncounted' (which demonstrated statistically significant numeracy gains, Wilcoxon W = 143, p = .008, large effect size |r_rb| = 0.52), the repository enforces blocking CI lanes across Vitest frontend suites, Deno Supabase tests, and Rust cargo test/clippy checks.",
        },
      ],
      takeaway:
        "Closing early math gaps in Philippine classrooms requires solving the pedagogical problem and the infrastructure problem together: culturally familiar play for competencies like sequencing, running on an offline-first engine that never waits on school Wi-Fi.",
    },
  },
]
