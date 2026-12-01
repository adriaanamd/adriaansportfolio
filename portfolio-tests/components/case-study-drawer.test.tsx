import { render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import CaseStudyDrawer from "../../portfolio-frontend/src/components/CaseStudyDrawer"
import { makeFeaturedProject } from "../fixtures/projects"

describe("CaseStudyDrawer", () => {
  it("renders team credits and links members that include a portfolio URL", () => {
    const project = makeFeaturedProject({
      slug: "scan2borrow-qa",
      title: "Project Scan2Borrow",
      caseStudy: {
        ...makeFeaturedProject().caseStudy,
        teamLabel: "Team · Project Scan2Borrow",
        team: [
          { name: "Adriaan Dimate", role: "Full-Stack Engineer" },
          {
            name: "Jenina Margaret Vargas",
            role: "Full-Stack Engineer",
            url: "https://jenina-portfolio.netlify.app/",
          },
        ],
      },
    })

    render(
      <CaseStudyDrawer
        project={project}
        allProjects={[project]}
        onSelectProject={vi.fn()}
        onClose={vi.fn()}
      />,
    )

    expect(screen.getByText("Team · Project Scan2Borrow")).toBeInTheDocument()
    expect(screen.getByText("Adriaan Dimate")).toBeInTheDocument()
    expect(
      screen.queryByRole("link", { name: /Adriaan Dimate/i }),
    ).not.toBeInTheDocument()

    const jeninaLink = screen.getByRole("link", {
      name: /Jenina Margaret Vargas/i,
    })
    expect(jeninaLink).toHaveAttribute(
      "href",
      "https://jenina-portfolio.netlify.app/",
    )
    expect(jeninaLink).toHaveAttribute("target", "_blank")
    expect(jeninaLink).toHaveAttribute("rel", "noreferrer")
  })

  it("renders paperStatusNote without a Research paper link when paperLink is omitted", () => {
    const project = makeFeaturedProject({
      slug: "meatlens-swe",
      title: "Project MeatLens",
      paperStatusNote: "Research paper: coming soon",
    })

    render(
      <CaseStudyDrawer
        project={project}
        allProjects={[project]}
        onSelectProject={vi.fn()}
        onClose={vi.fn()}
      />,
    )

    expect(screen.getByText("Research paper: coming soon")).toBeInTheDocument()
    expect(
      screen.queryByRole("link", { name: /Research paper/i }),
    ).not.toBeInTheDocument()
  })
})
