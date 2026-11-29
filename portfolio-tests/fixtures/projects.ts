import type { FeaturedProject } from "../../portfolio-frontend/src/data/projects/types"

export function makeFeaturedProject(
  overrides: Partial<FeaturedProject> = {},
): FeaturedProject {
  return {
    slug: "sample-qa-project",
    title: "Sample QA Suite",
    image: "/sample-preview.png",
    eyebrow: "QA case study · Sample",
    description:
      "Automated verification suite covering critical user journeys and edge cases.",
    tags: ["Vitest", "Playwright", "TypeScript"],
    link: "https://github.com/adriaanamd/sample-qa-suite",
    accent: "wine",
    caseStudy: {
      track: "qa",
      subtitle: "Deterministic test architecture for web workflows.",
      role: "QA Engineer",
      context: "Sample Project",
      focus: "Unit · Integration · E2E",
      metrics: [{ value: "100%", label: "Critical path coverage" }],
      sections: [
        {
          eyebrow: "01 · Scope",
          title: "Testing the core flows",
          body: "Structured verification across UI and API boundaries.",
        },
      ],
      takeaway: "Reliable test gates prevent regressions early.",
    },
    ...overrides,
  }
}
