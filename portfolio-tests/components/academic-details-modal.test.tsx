import { render, screen, within } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { describe, expect, it, vi } from "vitest"

import AcademicDetailsModal from "../../portfolio-frontend/src/components/AcademicDetailsModal"
import { characterReferences } from "../../portfolio-frontend/src/data/academic/character-references"
import { courseCertifications } from "../../portfolio-frontend/src/data/academic/course-certifications"

describe("AcademicDetailsModal", () => {
  it("renders nothing when closed", () => {
    render(<AcademicDetailsModal open={false} onClose={vi.fn()} />)

    expect(screen.queryByRole("dialog")).not.toBeInTheDocument()
  })

  it("shows Character references first and course certifications with viewable PDFs", async () => {
    const user = userEvent.setup()
    const onClose = vi.fn()

    render(<AcademicDetailsModal open onClose={onClose} />)

    const dialog = screen.getByRole("dialog", { name: /Academic details/i })
    expect(dialog).toBeInTheDocument()

    const referencesTab = screen.getByRole("tab", {
      name: "Character references",
    })
    const courseTab = screen.getByRole("tab", {
      name: "Course certifications",
    })

    const renderedTabs = screen.getAllByRole("tab")
    expect(renderedTabs.map((tab) => tab.textContent)).toEqual([
      "Character references",
      "Course certifications",
    ])

    expect(referencesTab).toHaveAttribute("aria-selected", "true")
    expect(courseTab).toHaveAttribute("aria-selected", "false")

    const referencesPanel = screen.getByRole("tabpanel", {
      name: "Character references",
    })

    for (const reference of characterReferences) {
      const heading = within(referencesPanel).getByRole("heading", {
        level: 3,
        name: reference.name,
      })
      const card = heading.closest("li")
      expect(card).not.toBeNull()

      if (card) {
        expect(within(card).getByText(reference.role)).toBeInTheDocument()
        expect(
          within(card).getByRole("link", { name: reference.email }),
        ).toHaveAttribute("href", `mailto:${reference.email}`)
      }
    }

    await user.click(courseTab)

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
        expect(
          within(card).getByRole("button", { name: /View PDF/i }),
        ).toBeInTheDocument()
        expect(
          within(card).getByRole("link", { name: /Open in new tab/i }),
        ).toHaveAttribute("href", certification.pdfHref)
      }
    }

    const firstCertification = courseCertifications[0]!
    const firstCard = within(coursePanel)
      .getByRole("heading", { level: 3, name: firstCertification.title })
      .closest("li")!

    await user.click(
      within(firstCard).getByRole("button", { name: /View PDF/i }),
    )

    expect(
      screen.getByTitle(`${firstCertification.title} certificate PDF preview`),
    ).toHaveAttribute("src", firstCertification.pdfHref)
    expect(screen.getByRole("link", { name: /Download PDF/i })).toHaveAttribute(
      "download",
      "introduction-to-data-science.pdf",
    )
    expect(
      screen.getByRole("link", { name: /Open in new tab/i }),
    ).toHaveAttribute("href", firstCertification.pdfHref)

    await user.keyboard("{Escape}")
    expect(onClose).not.toHaveBeenCalled()
    expect(
      screen.getByRole("tabpanel", { name: "Course certifications" }),
    ).toBeInTheDocument()

    const refreshedReferencesTab = screen.getByRole("tab", {
      name: "Character references",
    })
    const refreshedCourseTab = screen.getByRole("tab", {
      name: "Course certifications",
    })

    refreshedCourseTab.focus()
    await user.keyboard("{ArrowLeft}")
    expect(refreshedReferencesTab).toHaveAttribute("aria-selected", "true")
    expect(refreshedReferencesTab).toHaveFocus()

    await user.click(
      screen.getByRole("button", { name: "Close academic details" }),
    )
    await user.click(dialog)
    await user.keyboard("{Escape}")

    expect(onClose).toHaveBeenCalledTimes(3)
  })
})
