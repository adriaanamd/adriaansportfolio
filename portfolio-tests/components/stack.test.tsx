import { fireEvent, render, screen, within } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { stack } from "../../portfolio-frontend/src/data/stack/stack"
import Stack from "../../portfolio-frontend/src/pages/stack"

describe("Stack", () => {
  it("renders the technical expertise heading, summary counts, icons, and all disciplines", () => {
    render(<Stack />)

    expect(
      screen.getByRole("heading", {
        level: 2,
        name: /Technical expertise/i,
      }),
    ).toBeInTheDocument()

    expect(
      screen.getByText(
        "Technologies and practices behind the systems I build, test, and maintain.",
      ),
    ).toBeInTheDocument()

    const totalItems = stack.reduce(
      (total, discipline) =>
        total +
        discipline.subgroups.reduce(
          (subgroupTotal, subgroup) => subgroupTotal + subgroup.items.length,
          0,
        ),
      0,
    )
    expect(screen.getByText(String(totalItems))).toBeInTheDocument()
    expect(screen.getByText(String(stack.length))).toBeInTheDocument()

    expect(screen.getByText("Primary specialization")).toBeInTheDocument()
    expect(
      screen.getByRole("heading", { level: 4, name: "Languages & frameworks" }),
    ).toBeInTheDocument()
    expect(
      screen.getByRole("heading", { level: 4, name: "Data & persistence" }),
    ).toBeInTheDocument()

    for (const discipline of stack) {
      const article = screen.getByRole("article", { name: discipline.title })
      for (const subgroup of discipline.subgroups) {
        for (const item of subgroup.items) {
          const label = within(article).getByText(item.name)
          const row = label.closest("li")
          expect(row).not.toBeNull()
          if (item.icon) {
            expect(row?.querySelector("img")).toHaveAttribute("src", item.icon)
          } else {
            expect(row?.querySelector("svg")).not.toBeNull()
          }
        }
      }
    }

    expect(screen.queryByText(/manual testing/i)).not.toBeInTheDocument()
  })

  it("falls back to a two-letter monogram when a remote icon fails to load", () => {
    const { container } = render(<Stack />)
    const firstImage = container.querySelector("img")
    expect(firstImage).not.toBeNull()

    if (firstImage) {
      fireEvent.error(firstImage)
    }

    expect(screen.getByText("Pl")).toBeInTheDocument()
  })
})
