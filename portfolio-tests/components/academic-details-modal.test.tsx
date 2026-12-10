import { render, screen, within } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { describe, expect, it, vi } from "vitest"

import AcademicDetailsModal from "../../portfolio-frontend/src/components/AcademicDetailsModal"
import { courseCertifications } from "../../portfolio-frontend/src/data/academic/course-certifications"

describe("AcademicDetailsModal", () => {
  it("renders nothing when closed", () => {
    render(<AcademicDetailsModal open={false} onClose={vi.fn()} />)

    expect(screen.queryByRole("dialog")).not.toBeInTheDocument()
  })

  it("shows Cisco Networking Academy course certifications and Character references tabs", async () => {
    const user = userEvent.setup()
    const onClose = vi.fn()

    render(<AcademicDetailsModal open onClose={onClose} />)

    const dialog = screen.getByRole("dialog", { name: /Academic details/i })
    expect(dialog).toBeInTheDocument()

    const courseTab = screen.getByRole("tab", {
      name: "Course certifications",
    })
    const referencesTab = screen.getByRole("tab", {
      name: "Character references",
    })

    expect(courseTab).toHaveAttribute("aria-selected", "true")
    expect(referencesTab).toHaveAttribute("aria-selected", "false")

    const coursePanel = screen.getByRole("tabpanel", {
      name: "Course certifications",
    })
    for (const certification of courseCertifications) {
      const heading = within(coursePanel).getByRole("heading", {
        level: 3,
        name: certification.title,
      })
      const card = heading.closest("li")
      expect(card).not.toBeNull()

      if (card) {
        expect(
          within(card).getByText(certification.completedDate),
        ).toBeInTheDocument()
        expect(
          within(card).getByText(
            `${certification.program} · Offered by ${certification.offeredBy}`,
          ),
        ).toBeInTheDocument()
        expect(
          within(card).getByText(`Signed by ${certification.signatory}`),
        ).toBeInTheDocument()
      }
    }

    await user.click(referencesTab)

    expect(referencesTab).toHaveAttribute("aria-selected", "true")
    expect(courseTab).toHaveAttribute("aria-selected", "false")
    expect(
      screen.getByRole("tabpanel", { name: "Character references" }),
    ).toHaveTextContent("Details coming soon.")

    await user.keyboard("{ArrowLeft}")
    expect(courseTab).toHaveAttribute("aria-selected", "true")
    expect(courseTab).toHaveFocus()

    await user.click(
      screen.getByRole("button", { name: "Close academic details" }),
    )
    await user.click(dialog)
    await user.keyboard("{Escape}")

    expect(onClose).toHaveBeenCalledTimes(3)
  })
})
