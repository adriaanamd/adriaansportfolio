import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { describe, expect, it, vi } from "vitest"

import ResumeModal from "../../portfolio-frontend/src/components/ResumeModal"
import { activeResumeHref } from "../../portfolio-frontend/src/data/resume"
import Hero from "../../portfolio-frontend/src/pages/hero"

describe("ResumeModal", () => {
  it("renders nothing when closed", () => {
    render(
      <ResumeModal
        open={false}
        resumeHref={activeResumeHref}
        onClose={vi.fn()}
      />,
    )

    expect(screen.queryByRole("dialog")).not.toBeInTheDocument()
  })

  it("renders the PDF preview, download CV link, and closes via button, backdrop, and Escape", async () => {
    const user = userEvent.setup()
    const onClose = vi.fn()

    render(<ResumeModal open resumeHref={activeResumeHref} onClose={onClose} />)

    const dialog = screen.getByRole("dialog", {
      name: /Adriaan M\. Dimate — Resume/i,
    })
    expect(dialog).toBeInTheDocument()

    const previewFrame = screen.getByTitle(
      "Adriaan M. Dimate Resume PDF preview",
    )
    expect(previewFrame).toHaveAttribute("src", activeResumeHref)

    const downloadLink = screen.getByRole("link", { name: /Download CV/i })
    expect(downloadLink).toHaveAttribute("href", activeResumeHref)
    expect(downloadLink).toHaveAttribute(
      "download",
      "adriaan-dimate-resume.pdf",
    )

    await user.click(
      screen.getByRole("button", { name: "Close resume preview" }),
    )
    await user.click(dialog)
    await user.keyboard("{Escape}")

    expect(onClose).toHaveBeenCalledTimes(3)
  })
})

describe("Hero resume preview flow", () => {
  it("opens the resume preview modal from the View resume button instead of a new-tab link", async () => {
    const user = userEvent.setup()

    render(<Hero />)

    expect(
      screen.queryByRole("link", { name: /View resume/i }),
    ).not.toBeInTheDocument()

    const trigger = screen.getByRole("button", { name: /View resume/i })
    await user.click(trigger)

    expect(
      screen.getByRole("dialog", { name: /Adriaan M\. Dimate — Resume/i }),
    ).toBeInTheDocument()
    expect(
      screen.getByTitle("Adriaan M. Dimate Resume PDF preview"),
    ).toHaveAttribute("src", activeResumeHref)
    expect(screen.getByRole("link", { name: /Download CV/i })).toHaveAttribute(
      "download",
      "adriaan-dimate-resume.pdf",
    )

    await user.click(
      screen.getByRole("button", { name: "Close resume preview" }),
    )

    expect(
      screen.queryByRole("dialog", { name: /Adriaan M\. Dimate — Resume/i }),
    ).not.toBeInTheDocument()
    expect(trigger).toHaveFocus()
  })
})
