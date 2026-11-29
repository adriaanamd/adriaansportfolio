import { describe, expect, it } from "vitest"

import {
  experience,
  experienceByVariant,
  primaryExperience,
  secondaryExperience,
} from "../../portfolio-frontend/src/data/experience/work-experience"
import {
  ACTIVE_RESUME_VARIANT,
  RESUME_PDF_PATHS,
  activeResumeHref,
} from "../../portfolio-frontend/src/data/resume"
import { stack } from "../../portfolio-frontend/src/data/stack/stack"

describe("resume and experience data", () => {
  it("resolves activeResumeHref from ACTIVE_RESUME_VARIANT", () => {
    expect(activeResumeHref).toBe(RESUME_PDF_PATHS[ACTIVE_RESUME_VARIANT])
    expect(activeResumeHref.startsWith("/")).toBe(true)
    expect(activeResumeHref.endsWith(".pdf")).toBe(true)
  })

  it("selects work experience matching the active resume variant", () => {
    expect(experience).toEqual(experienceByVariant[ACTIVE_RESUME_VARIANT])
    expect(primaryExperience.length).toBeGreaterThan(0)
    expect(secondaryExperience.length).toBeGreaterThan(0)

    for (const item of [...primaryExperience, ...secondaryExperience]) {
      expect(item.dates.trim().length).toBeGreaterThan(0)
      expect(item.role.trim().length).toBeGreaterThan(0)
      expect(item.company.trim().length).toBeGreaterThan(0)
      expect(item.tags.length).toBeGreaterThan(0)
    }
  })

  it("defines unique tech stack groups with valid icon URLs", () => {
    const groupNames = stack.map((entry) => entry.group)
    expect(new Set(groupNames).size).toBe(groupNames.length)

    for (const group of stack) {
      expect(group.items.length).toBeGreaterThan(0)
      for (const item of group.items) {
        expect(item.name.trim().length).toBeGreaterThan(0)
        const parsed = new URL(item.icon)
        expect(parsed.protocol).toBe("https:")
      }
    }

    const frontend = stack.find((entry) => entry.group === "FRONTEND")
    const backend = stack.find((entry) => entry.group === "BACKEND")
    expect(frontend?.items.some((item) => item.name === "Next.js")).toBe(true)
    expect(frontend?.items.some((item) => item.name === "TanStack Start")).toBe(
      true,
    )
    expect(frontend?.items.some((item) => item.name === "TanStack Query")).toBe(
      false,
    )
    expect(frontend?.items.some((item) => item.name === "Angular")).toBe(false)
    expect(backend?.items).toHaveLength(7)
    expect(backend?.items.some((item) => item.name === "FastAPI")).toBe(true)
  })
})
