import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { describe, expect, it, vi } from "vitest"

import ProjectCard from "../../portfolio-frontend/src/components/ProjectCard"
import { makeFeaturedProject } from "../fixtures/projects"

describe("ProjectCard", () => {
  it("renders project metadata, tags, and conditional demo/paper links", () => {
    const project = makeFeaturedProject({
      liveDemo: "https://example.com/demo",
      paperLink: "https://example.com/paper.pdf",
    })

    render(
      <ProjectCard project={project} index={0} onOpenCaseStudy={vi.fn()} />,
    )

    expect(screen.getByText(project.eyebrow)).toBeInTheDocument()
    expect(
      screen.getByRole("button", { name: project.title }),
    ).toBeInTheDocument()
    expect(screen.getByText(project.description)).toBeInTheDocument()

    for (const tag of project.tags) {
      expect(screen.getByText(tag)).toBeInTheDocument()
    }

    expect(screen.getByRole("link", { name: /Live demo/i })).toHaveAttribute(
      "href",
      "https://example.com/demo",
    )
    expect(
      screen.getByRole("link", { name: /Research paper/i }),
    ).toHaveAttribute("href", "https://example.com/paper.pdf")
  })

  it("renders custom liveLabel, liveStatusNote, and paperStatusNote when provided", () => {
    const project = makeFeaturedProject({
      liveDemo: "https://example.com/prototype",
      liveLabel: "Old site (prototype)",
      liveStatusNote: "New site: to follow",
      paperStatusNote: "Research paper: coming soon",
    })

    render(
      <ProjectCard project={project} index={0} onOpenCaseStudy={vi.fn()} />,
    )

    expect(
      screen.getByRole("link", { name: /Old site \(prototype\)/i }),
    ).toHaveAttribute("href", "https://example.com/prototype")
    expect(screen.getByText("New site: to follow")).toBeInTheDocument()
    expect(screen.getByText("Research paper: coming soon")).toBeInTheDocument()
    expect(
      screen.queryByRole("link", { name: /Research paper/i }),
    ).not.toBeInTheDocument()
  })

  it("triggers onOpenCaseStudy from title/button and onViewPicture from the visual preview", async () => {
    const user = userEvent.setup()
    const onOpenCaseStudy = vi.fn()
    const onViewPicture = vi.fn()
    const project = makeFeaturedProject({
      slug: "camflea-qa",
      title: "CamFlea",
    })

    render(
      <ProjectCard
        project={project}
        index={0}
        onOpenCaseStudy={onOpenCaseStudy}
        onViewPicture={onViewPicture}
      />,
    )

    expect(screen.getByText(/View picture/i)).toBeInTheDocument()
    expect(screen.queryByText(/^Read case study$/i)).not.toBeInTheDocument()

    await user.click(
      screen.getByRole("button", { name: /Read mini case study$/i }),
    )
    await user.click(screen.getByRole("button", { name: "CamFlea" }))

    expect(onOpenCaseStudy).toHaveBeenCalledTimes(2)
    expect(onOpenCaseStudy).toHaveBeenNthCalledWith(1, "camflea-qa")
    expect(onOpenCaseStudy).toHaveBeenNthCalledWith(2, "camflea-qa")

    const visualTrigger = screen.getByRole("button", {
      name: "View picture for CamFlea",
    })
    await user.click(visualTrigger)
    visualTrigger.focus()
    await user.keyboard("{Enter}")
    await user.keyboard(" ")

    expect(onViewPicture).toHaveBeenCalledTimes(3)
    expect(onViewPicture).toHaveBeenNthCalledWith(1, project)
    expect(onViewPicture).toHaveBeenNthCalledWith(2, project)
    expect(onViewPicture).toHaveBeenNthCalledWith(3, project)
  })
})
