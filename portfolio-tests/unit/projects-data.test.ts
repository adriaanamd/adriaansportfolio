import { describe, expect, it } from "vitest"

import { significantArchiveProjects } from "../../portfolio-frontend/src/data/projects/archive"
import { qaFeaturedProjects } from "../../portfolio-frontend/src/data/projects/qa/qa-featured"
import { engineeringFeaturedProjects } from "../../portfolio-frontend/src/data/projects/swe/se-featured"

const VALID_ACCENTS = new Set(["wine", "sage", "sand"])

function assertValidHttpUrl(url: string) {
  const parsed = new URL(url)
  expect(["http:", "https:"]).toContain(parsed.protocol)
}

function assertValidLink(url: string) {
  if (url.startsWith("/")) {
    expect(url.length).toBeGreaterThan(1)
    return
  }
  assertValidHttpUrl(url)
}

describe("portfolio project data integrity", () => {
  it("provides 3 featured QA projects and 3 featured engineering projects", () => {
    expect(qaFeaturedProjects).toHaveLength(3)
    expect(engineeringFeaturedProjects).toHaveLength(3)
    expect(
      engineeringFeaturedProjects.some((project) => project.slug === "zippo"),
    ).toBe(true)
    const examhub = significantArchiveProjects.find(
      (project) => project.slug === "examhub-swe",
    )
    expect(examhub).toBeDefined()
    expect(examhub?.title).toBe("Project ExamHub")
    expect(examhub?.liveUrl).toBe("https://examhub-ccs.netlify.app/")
    expect(examhub?.caseStudy.metrics).toContainEqual({
      value: "0.344 Ability RMSE",
      label:
        "Mean root-mean-square error between estimated and generated ability for randomesque CAT on 500 synthetic Rasch items (3 seeds × 200 students); fixed-form baseline: 0.415",
    })
    expect(examhub?.extraLinks).toContainEqual({
      label: "GitLab backup",
      url: "https://gitlab.com/Thalanas110/examhub-backup",
    })

    const camflea = qaFeaturedProjects.find(
      (project) => project.slug === "camflea-qa",
    )
    expect(camflea).toBeDefined()
    expect(camflea?.link).toBe("https://github.com/adriaanamd/camflea")
    expect(camflea?.linkLabel).toBe("New repository")
    expect(camflea?.extraLinks).toEqual([
      {
        label: "Old site",
        url: "https://camflea-newer2.vercel.app/",
      },
      {
        label: "Old repository",
        url: "https://github.com/adriaanamd/camflea-new",
      },
    ])
    expect(camflea?.liveDemo).toBe("https://camflea-main.vercel.app/")
    expect(camflea?.liveLabel).toBe("Live site")
    expect(camflea?.liveStatusNote).toBeUndefined()
    expect(camflea?.caseStudy.teamLabel).toBe("Team · Project CamFlea")
    expect(camflea?.caseStudy.team).toEqual([
      { name: "Adriaan Dimate", role: "Full-Stack Engineer" },
      { name: "James Lawrence Dela Cruz", role: "Full-Stack Engineer" },
    ])

    const scan2borrow = significantArchiveProjects.find(
      (project) => project.slug === "scan2borrow-qa",
    )
    expect(scan2borrow).toBeDefined()
    expect(
      qaFeaturedProjects.some((project) => project.slug === "scan2borrow-qa"),
    ).toBe(false)
    expect(scan2borrow?.extraLinks).toContainEqual({
      label: "GitLab backup",
      url: "https://gitlab.com/Thalanas110/scan2borrow-backup",
    })
    expect(scan2borrow?.caseStudy?.teamLabel).toBe(
      "Team · Project Scan2Borrow",
    )
    expect(scan2borrow?.caseStudy?.team).toEqual([
      { name: "Adriaan Dimate", role: "Full-Stack Engineer" },
      {
        name: "Jenina Margaret Vargas",
        role: "Full-Stack Engineer",
        url: "https://jenina-portfolio.netlify.app/",
      },
    ])

    const rservice = qaFeaturedProjects.find(
      (project) => project.slug === "rservice-qa",
    )
    expect(rservice).toBeDefined()
    expect(rservice?.title).toBe("Project RService")
    expect(rservice?.link).toBe(
      "https://github.com/adriaanamd/Project-RService",
    )
    expect(rservice?.linkLabel).toBe("Rebuild repository")
    expect(rservice?.liveDemo).toBe("https://rservice.netlify.app/")
    expect(rservice?.liveLabel).toBe("Live site")
    expect(rservice?.caseStudy.teamLabel).toBe(
      "Credits · Original 2023 Application",
    )
    expect(rservice?.caseStudy.team).toEqual([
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
    ])

    const shekinah = qaFeaturedProjects.find(
      (project) => project.slug === "shekinah-qa",
    )
    expect(shekinah?.caseStudy.team).toBeUndefined()

    const zippo = engineeringFeaturedProjects.find(
      (project) => project.slug === "zippo",
    )
    expect(zippo).toBeDefined()
    expect(zippo?.link).toBe("https://github.com/adriaanamd/zippo")
    expect(zippo?.linkLabel).toBe("New repository")
    expect(zippo?.extraLinks).toEqual([
      {
        label: "Old site (prototype)",
        url: "https://zippo-five.vercel.app/",
      },
      {
        label: "Old repository",
        url: "https://github.com/adriaanamd/zippo-old",
      },
    ])
    expect(zippo?.liveDemo).toBe("https://zippo-ecru.vercel.app/")
    expect(zippo?.liveLabel).toBe("Live site")
    expect(zippo?.liveStatusNote).toBeUndefined()

    const meatlensSwe = engineeringFeaturedProjects.find(
      (project) => project.slug === "meatlens-swe",
    )
    expect(meatlensSwe?.extraLinks).toContainEqual({
      label: "GitLab backup",
      url: "https://gitlab.com/Thalanas110/meatlens-application-backuop",
    })
    expect(meatlensSwe?.paperLink).toBeUndefined()
    expect(meatlensSwe?.paperStatusNote).toBe("Research paper: coming soon")
    expect(meatlensSwe?.tags).toEqual(
      expect.arrayContaining([
        "AWS EC2",
        "AWS CloudFront",
        "AWS CloudFormation",
      ]),
    )

    const meatlensQa = significantArchiveProjects.find(
      (project) => project.slug === "meatlens-qa",
    )
    expect(meatlensQa?.extraLinks).toContainEqual({
      label: "GitLab backup",
      url: "https://gitlab.com/Thalanas110/meatlens-application-backuop",
    })
    expect(meatlensQa?.paperLink).toBeUndefined()
    expect(meatlensQa?.paperStatusNote).toBe("Research paper: coming soon")
    expect(meatlensQa?.tags).toEqual(
      expect.arrayContaining([
        "AWS EC2",
        "AWS CloudFront",
        "AWS CloudFormation",
      ]),
    )

    const snapbooth = significantArchiveProjects.find(
      (project) => project.slug === "snapbooth",
    )
    expect(snapbooth).toBeDefined()
    expect(snapbooth?.repoUrl).toBe("https://github.com/adriaanamd/snapbooth")
    expect(snapbooth?.repoLabel).toBe("Main repository")
    expect(snapbooth?.extraLinks).toEqual([
      {
        label: "Backend hosting repository",
        url: "https://github.com/prettyaciee/snapbooth-prod",
      },
    ])
    expect(snapbooth?.caseStudy).toBeDefined()
    expect(snapbooth?.caseStudy?.teamLabel).toBe("Team · Project SnapBooth")
    expect(snapbooth?.caseStudy?.team).toEqual([
      {
        name: "Adriaan Dimate",
        role: "Co-Creator & Full-Stack Engineer",
      },
      {
        name: "Annah Claire M. Bongabong",
        role: "Co-Creator & Full-Stack Engineer",
        url: "https://annahportfolio.netlify.app/",
      },
    ])
  })

  it("maintains unique slugs across all featured and archive projects", () => {
    const allSlugs = [
      ...qaFeaturedProjects.map((project) => project.slug),
      ...engineeringFeaturedProjects.map((project) => project.slug),
      ...significantArchiveProjects.map((project) => project.slug),
    ]

    expect(new Set(allSlugs).size).toBe(allSlugs.length)
  })

  it("ensures every featured project has a complete case study and valid links", () => {
    const featured = [...qaFeaturedProjects, ...engineeringFeaturedProjects]

    for (const project of featured) {
      expect(project.title.trim().length).toBeGreaterThan(0)
      expect(project.description.trim().length).toBeGreaterThan(0)
      expect(project.tags.length).toBeGreaterThan(0)
      expect(VALID_ACCENTS.has(project.accent)).toBe(true)

      assertValidHttpUrl(project.link)
      if (project.liveDemo) assertValidLink(project.liveDemo)
      if (project.paperLink) assertValidLink(project.paperLink)
      for (const extra of project.extraLinks ?? []) {
        expect(extra.label.trim().length).toBeGreaterThan(0)
        assertValidHttpUrl(extra.url)
      }

      expect(["qa", "engineering"]).toContain(project.caseStudy.track)
      expect(project.caseStudy.subtitle.trim().length).toBeGreaterThan(0)
      expect(project.caseStudy.metrics.length).toBeGreaterThan(0)
      expect(project.caseStudy.sections.length).toBeGreaterThan(0)
      expect(project.caseStudy.takeaway.trim().length).toBeGreaterThan(0)

      const credits = [
        ...(project.caseStudy.team ?? []),
        ...(project.caseStudy.advisor ? [project.caseStudy.advisor] : []),
        ...(project.caseStudy.panel ?? []),
      ]
      for (const credit of credits) {
        expect(credit.name.trim().length).toBeGreaterThan(0)
        expect(credit.role.trim().length).toBeGreaterThan(0)
        if (credit.url) assertValidHttpUrl(credit.url)
      }
    }
  })

  it("ensures every archive project has highlights, tags, valid accent, and valid URLs", () => {
    expect(significantArchiveProjects.length).toBeGreaterThan(0)

    for (const project of significantArchiveProjects) {
      expect(project.title.trim().length).toBeGreaterThan(0)
      expect(project.highlights.length).toBeGreaterThan(0)
      expect(project.tags.length).toBeGreaterThan(0)
      expect(VALID_ACCENTS.has(project.accent)).toBe(true)

      if (project.repoUrl) assertValidHttpUrl(project.repoUrl)
      if (project.liveUrl) assertValidLink(project.liveUrl)
      if (project.paperLink) assertValidLink(project.paperLink)
      for (const extra of project.extraLinks ?? []) {
        expect(extra.label.trim().length).toBeGreaterThan(0)
        assertValidHttpUrl(extra.url)
      }

      if (project.caseStudy) {
        expect(["qa", "engineering"]).toContain(project.caseStudy.track)
        expect(project.caseStudy.subtitle.trim().length).toBeGreaterThan(0)
        expect(project.caseStudy.metrics.length).toBeGreaterThan(0)
        expect(project.caseStudy.sections.length).toBeGreaterThan(0)
        expect(project.caseStudy.takeaway.trim().length).toBeGreaterThan(0)

        const credits = [
          ...(project.caseStudy.team ?? []),
          ...(project.caseStudy.advisor ? [project.caseStudy.advisor] : []),
          ...(project.caseStudy.panel ?? []),
        ]
        for (const credit of credits) {
          expect(credit.name.trim().length).toBeGreaterThan(0)
          expect(credit.role.trim().length).toBeGreaterThan(0)
          if (credit.url) assertValidHttpUrl(credit.url)
        }
      }
    }
  })
})
