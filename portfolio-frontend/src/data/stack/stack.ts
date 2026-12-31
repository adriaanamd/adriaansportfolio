export type StackGlyph =
  | "api"
  | "automation"
  | "budgets"
  | "catch2"
  | "cicd"
  | "ndi"
  | "reaper"
  | "regression"
  | "tdd"

export type StackItem = {
  name: string
  icon: string
  iconBackground?: string
  glyph?: never
} | {
  name: string
  glyph: StackGlyph
  iconBackground?: string
  icon?: never
}

export type StackSubgroup = {
  label?: string
  items: StackItem[]
}

export type StackDiscipline = {
  id: string
  title: string
  badge?: string
  subgroups: StackSubgroup[]
}

const simpleIcon = (slug: string) =>
  `https://cdn.simpleicons.org/${slug}/526540`

const customIcons = {
  aitum: "https://aitum.tv/logo.svg",
  antigravity:
    "https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@latest/icons/antigravity-color.svg",
  aws: "https://api.iconify.design/simple-icons/amazonaws.svg?color=%23526540",
  awsCloudFormation: "https://api.iconify.design/logos/aws-cloudformation.svg",
  awsEc2: "https://api.iconify.design/logos/aws-ec2.svg",
  awsIam: "https://api.iconify.design/logos/aws-iam.svg",
  awsLightsail: "https://api.iconify.design/logos/aws-lightsail.svg",
  awsS3: "https://api.iconify.design/logos/aws-s3.svg",
  codex:
    "https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@latest/icons/codex-color.svg",
  ibmCloud: "https://api.iconify.design/carbon/ibm-cloud.svg?color=%23526540",
  ibmCodeEngine:
    "https://api.iconify.design/carbon/ibm-cloud-code-engine.svg?color=%23526540",
  ibmContainerRegistry:
    "https://api.iconify.design/carbon/cloud-registry.svg?color=%23526540",
  ibmIam: "https://api.iconify.design/carbon/id-management.svg?color=%23526540",
  photoshop:
    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/photoshop/photoshop-plain.svg",
  playwright:
    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/playwright/playwright-original.svg",
  propresenter:
    "https://cdn.prod.website-files.com/662f9c93a3bc73a71bd8dc81/662ff398fa7d280a13da12d3_ProPresenter_white_svg.svg",
}

export const stack: StackDiscipline[] = [
  {
    id: "quality-engineering",
    title: "Quality Engineering",
    badge: "Primary specialization",
    subgroups: [
      {
        items: [
          { name: "Playwright", icon: customIcons.playwright },
          { name: "Cypress", icon: simpleIcon("cypress") },
          { name: "Vitest", icon: simpleIcon("vitest") },
          { name: "Postman", icon: simpleIcon("postman") },
          { name: "Catch2", glyph: "catch2" },
          { name: "Qt Test", icon: simpleIcon("qt") },
          { name: "PHPUnit", icon: simpleIcon("php") },
          { name: "Test Automation", glyph: "automation" },
          { name: "TDD", glyph: "tdd" },
          { name: "API Testing", glyph: "api" },
          { name: "Regression Testing", glyph: "regression" },
        ],
      },
    ],
  },
  {
    id: "software-engineering",
    title: "Software Engineering",
    subgroups: [
      {
        label: "Languages & frameworks",
        items: [
          { name: "TypeScript", icon: simpleIcon("typescript") },
          { name: "JavaScript", icon: simpleIcon("javascript") },
          { name: "Python", icon: simpleIcon("python") },
          { name: "C++", icon: simpleIcon("cplusplus") },
          { name: "React", icon: simpleIcon("react") },
          { name: "Angular", icon: simpleIcon("angular") },
          { name: "Next.js", icon: simpleIcon("nextdotjs") },
          { name: "TanStack Start", icon: simpleIcon("tanstack") },
          { name: "Tailwind CSS", icon: simpleIcon("tailwindcss") },
          { name: "Vite", icon: simpleIcon("vite") },
          { name: "Qt", icon: simpleIcon("qt") },
          { name: "Node.js", icon: simpleIcon("nodedotjs") },
          { name: "Deno", icon: simpleIcon("deno") },
          { name: "FastAPI", icon: simpleIcon("fastapi") },
          { name: "Express.js", icon: simpleIcon("express") },
          { name: "PHP", icon: simpleIcon("php") },
          { name: "Laravel", icon: simpleIcon("laravel") },
        ],
      },
      {
        label: "Data & persistence",
        items: [
          { name: "PostgreSQL", icon: simpleIcon("postgresql") },
          { name: "Supabase", icon: simpleIcon("supabase") },
          { name: "MySQL", icon: simpleIcon("mysql") },
          { name: "SQLite", icon: simpleIcon("sqlite") },
        ],
      },
    ],
  },
  {
    id: "devops-infrastructure",
    title: "Cloud, DevOps & Infrastructure",
    subgroups: [
      {
        label: "Cloud (AWS)",
        items: [
          { name: "AWS", icon: customIcons.aws },
          {
            name: "AWS EC2",
            icon: customIcons.awsEc2,
            iconBackground: "#ffffff",
          },
          {
            name: "AWS Lightsail",
            icon: customIcons.awsLightsail,
            iconBackground: "#ffffff",
          },
          {
            name: "AWS S3",
            icon: customIcons.awsS3,
            iconBackground: "#ffffff",
          },
          {
            name: "AWS IAM",
            icon: customIcons.awsIam,
            iconBackground: "#ffffff",
          },
          {
            name: "AWS CloudFormation",
            icon: customIcons.awsCloudFormation,
            iconBackground: "#ffffff",
          },
          { name: "AWS Budgets", glyph: "budgets" },
        ],
      },
      {
        label: "Cloud (IBM Cloud)",
        items: [
          { name: "IBM Cloud", icon: customIcons.ibmCloud },
          { name: "IBM Cloud Code Engine", icon: customIcons.ibmCodeEngine },
          {
            name: "IBM Cloud Container Registry",
            icon: customIcons.ibmContainerRegistry,
          },
          { name: "IBM Cloud IAM", icon: customIcons.ibmIam },
        ],
      },
      {
        label: "DevOps & deployment",
        items: [
          { name: "Docker", icon: simpleIcon("docker") },
          { name: "Git", icon: simpleIcon("git") },
          { name: "GitHub Actions", icon: simpleIcon("githubactions") },
          { name: "CI/CD", glyph: "cicd" },
          { name: "Vercel", icon: simpleIcon("vercel") },
          { name: "Netlify", icon: simpleIcon("netlify") },
          { name: "Render", icon: simpleIcon("render") },
        ],
      },
    ],
  },
  {
    id: "ai-assisted-engineering",
    title: "AI-Assisted Engineering",
    subgroups: [
      {
        items: [
          {
            name: "OpenAI Codex",
            icon: customIcons.codex,
            iconBackground: "#ffffff",
          },
          { name: "Google Antigravity", icon: customIcons.antigravity },
          { name: "Claude Code", icon: simpleIcon("claudecode") },
          { name: "GitHub Copilot", icon: simpleIcon("githubcopilot") },
          { name: "OpenCode", icon: simpleIcon("opencode") },
        ],
      },
    ],
  },
  {
    id: "broadcast-production",
    title: "Broadcast & Production Technology",
    subgroups: [
      {
        items: [
          { name: "OBS", icon: simpleIcon("obsstudio") },
          { name: "NDI", glyph: "ndi" },
          { name: "Aitum", icon: customIcons.aitum, iconBackground: "#24221f" },
          {
            name: "ProPresenter",
            icon: customIcons.propresenter,
            iconBackground: "#24221f",
          },
          { name: "REAPER", glyph: "reaper" },
        ],
      },
    ],
  },
  {
    id: "design-collaboration",
    title: "Design & Collaboration",
    subgroups: [
      {
        items: [
          { name: "Figma", icon: simpleIcon("figma") },
          { name: "Photoshop", icon: customIcons.photoshop },
          { name: "GIMP", icon: simpleIcon("gimp") },
          { name: "Trello", icon: simpleIcon("trello") },
          { name: "Jira", icon: simpleIcon("jira") },
        ],
      },
    ],
  },
]
