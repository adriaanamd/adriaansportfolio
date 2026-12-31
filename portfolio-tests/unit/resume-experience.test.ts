import fs from "node:fs"

import path from "node:path"

import { describe, expect, it } from "vitest"

import { courseCertifications } from "../../portfolio-frontend/src/data/academic/course-certifications"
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

  it("points every course certification pdfHref to an existing PDF in public/certificates/", () => {
    expect(courseCertifications.length).toBeGreaterThan(0)

    for (const certification of courseCertifications) {
      expect(certification.pdfHref.startsWith("/certificates/")).toBe(true)
      expect(certification.pdfHref.endsWith(".pdf")).toBe(true)

      const publicPdfPath = path.resolve(
        import.meta.dirname,
        "../../portfolio-frontend/public",
        certification.pdfHref.slice(1),
      )

      expect(fs.existsSync(publicPdfPath)).toBe(true)
      expect(fs.readFileSync(publicPdfPath).subarray(0, 5).toString()).toBe(
        "%PDF-",
      )
    }

    const gitattributesPath = path.resolve(
      import.meta.dirname,
      "../../.gitattributes",
    )
    expect(fs.readFileSync(gitattributesPath, "utf8")).toContain(
      "/portfolio-frontend/public/**/* -filter -diff -merge -text",
    )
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

  it("defines unique tech stack disciplines with non-empty subgroups and items", () => {
    const ids = stack.map((entry) => entry.id)
    const titles = stack.map((entry) => entry.title)

    expect(new Set(ids).size).toBe(ids.length)
    expect(new Set(titles).size).toBe(titles.length)
    expect(titles).toEqual([
      "Quality Engineering",
      "Software Engineering",
      "Cloud, DevOps & Infrastructure",
      "AI-Assisted Engineering",
      "Broadcast & Production Technology",
      "Design & Collaboration",
    ])

    const allItems: string[] = []
    for (const discipline of stack) {
      expect(discipline.id.trim().length).toBeGreaterThan(0)
      expect(discipline.title.trim().length).toBeGreaterThan(0)
      expect(discipline.subgroups.length).toBeGreaterThan(0)

      for (const subgroup of discipline.subgroups) {
        expect(subgroup.items.length).toBeGreaterThan(0)
        for (const item of subgroup.items) {
          expect(item.name.trim().length).toBeGreaterThan(0)
          if (item.icon) {
            const parsed = new URL(item.icon)
            expect(parsed.protocol).toBe("https:")
          } else {
            expect(item.glyph).toBeTruthy()
          }
          allItems.push(item.name)
        }
      }
    }

    expect(allItems.some((item) => /manual testing/i.test(item))).toBe(false)

    const quality = stack.find((entry) => entry.id === "quality-engineering")
    expect(quality?.badge).toBe("Primary specialization")

    const software = stack.find((entry) => entry.id === "software-engineering")
    expect(software?.subgroups.map((subgroup) => subgroup.label)).toEqual([
      "Languages & frameworks",
      "Data & persistence",
    ])
    expect(software?.subgroups[0]?.items.map((item) => item.name)).toEqual(
      expect.arrayContaining([
        "Next.js",
        "TanStack Start",
        "FastAPI",
        "Angular",
      ]),
    )
    expect(software?.subgroups[0]?.items.map((item) => item.name)).not.toEqual(
      expect.arrayContaining(["TanStack Query"]),
    )

    const cloudDevOps = stack.find(
      (entry) => entry.id === "devops-infrastructure",
    )
    expect(cloudDevOps?.subgroups.map((subgroup) => subgroup.label)).toEqual([
      "Cloud (AWS)",
      "Cloud (IBM Cloud)",
      "DevOps & deployment",
    ])
    expect(cloudDevOps?.subgroups[0]?.items.map((item) => item.name)).toEqual([
      "AWS",
      "AWS EC2",
      "AWS Lightsail",
      "AWS S3",
      "AWS IAM",
      "AWS CloudFormation",
      "AWS Budgets",
    ])
    expect(cloudDevOps?.subgroups[1]?.items.map((item) => item.name)).toEqual([
      "IBM Cloud",
      "IBM Cloud Code Engine",
      "IBM Cloud Container Registry",
      "IBM Cloud IAM",
    ])

    const designCollab = stack.find(
      (entry) => entry.id === "design-collaboration",
    )
    expect(designCollab?.subgroups[0]?.items.map((item) => item.name)).toEqual([
      "Figma",
      "Photoshop",
      "GIMP",
      "Trello",
      "Jira",
    ])
  })
})
