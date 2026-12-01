import fs from "node:fs"

import path from "node:path"

import { describe, expect, it } from "vitest"

import { experience } from "../../portfolio-frontend/src/data/experience/work-experience"

import { activeResumeHref } from "../../portfolio-frontend/src/data/resume"

import { stack } from "../../portfolio-frontend/src/data/stack/stack"

describe("resume and experience data", () => {
  it("points activeResumeHref to an existing PDF in public/", () => {
    expect(activeResumeHref.startsWith("/")).toBe(true)

    expect(activeResumeHref.endsWith(".pdf")).toBe(true)

    const publicPdfPath = path.resolve(
      import.meta.dirname,

      "../../portfolio-frontend/public",

      activeResumeHref.slice(1),
    )

    expect(fs.existsSync(publicPdfPath)).toBe(true)
  })

  it("defines complete work experience entries matching the resume", () => {
    expect(experience).toHaveLength(3)

    expect(experience.map((item) => item.role)).toEqual([
      "Volunteer Software Development Engineer in Test (SDET)",

      "Volunteer Production Staff",

      "Bookkeeper",
    ])

    for (const item of experience) {
      expect(item.dates.trim().length).toBeGreaterThan(0)

      expect(item.role.trim().length).toBeGreaterThan(0)

      expect(item.company.trim().length).toBeGreaterThan(0)

      expect(item.bullets?.length).toBeGreaterThan(0)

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
