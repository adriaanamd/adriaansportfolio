import { screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { NotFound } from "../../portfolio-frontend/src/pages/not-found"
import { renderWithRouter } from "../helpers/renderWithRouter"

describe("NotFound page", () => {
  it("renders the 404 heading, status badge, and requested route path", async () => {
    await renderWithRouter(<NotFound />, {
      initialEntry: "/missing-flight-plan",
      notFoundComponent: NotFound,
    })

    expect(screen.getByText("Status 404")).toBeInTheDocument()
    expect(
      screen.getByRole("heading", {
        level: 1,
        name: /Off the flight chart\./i,
      }),
    ).toBeInTheDocument()
    expect(screen.getAllByText("/missing-flight-plan")).toHaveLength(2)
    expect(screen.getByText("404 · Not Found")).toBeInTheDocument()
  })

  it("supports an explicit requestedPath override", async () => {
    await renderWithRouter(<NotFound requestedPath="/legacy/projects" />)

    expect(screen.getAllByText("/legacy/projects")).toHaveLength(2)
  })

  it("provides recovery navigation back to home, featured work, and archive", async () => {
    await renderWithRouter(<NotFound />, {
      initialEntry: "/unknown",
      notFoundComponent: NotFound,
    })

    const homeLink = screen.getByRole("link", { name: /Back to portfolio/i })
    expect(homeLink).toHaveAttribute("href", "/")

    const archiveLink = screen.getByRole("link", {
      name: /View project archive/i,
    })
    expect(archiveLink).toHaveAttribute("href", "/?page=archive")

    const featuredLink = screen.getByRole("link", {
      name: /Featured work.*Six primary QA/i,
    })
    expect(featuredLink).toHaveAttribute("href", "/#work")

    expect(
      screen.getByRole("navigation", { name: "Project archive navigation" }),
    ).toBeInTheDocument()
  })
})
