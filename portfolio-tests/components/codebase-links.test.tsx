import { fireEvent, render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { describe, expect, it, vi } from "vitest"

import CodebaseLinks from "../../portfolio-frontend/src/components/CodebaseLinks"

describe("CodebaseLinks", () => {
  it("renders nothing when no primary or extra repository links are provided", () => {
    const { container } = render(
      <CodebaseLinks singleLabel="View code" variant="card" />,
    )

    expect(container).toBeEmptyDOMElement()
  })

  it("renders a single external anchor when only one repository exists", () => {
    render(
      <CodebaseLinks
        primaryUrl="https://github.com/adriaanamd/camflea"
        singleLabel="View code"
        variant="card"
      />,
    )

    const link = screen.getByRole("link", { name: /View code/i })
    expect(link).toHaveAttribute(
      "href",
      "https://github.com/adriaanamd/camflea",
    )
    expect(link).toHaveAttribute("target", "_blank")
    expect(link).toHaveAttribute("rel", "noreferrer")
  })

  it("opens a repository menu, formats GitHub and GitLab slugs, and closes on Escape or outside pointerdown", async () => {
    const user = userEvent.setup()
    const onOpenChange = vi.fn()

    render(
      <div>
        <div data-testid="outside">Outside area</div>
        <CodebaseLinks
          primaryUrl="https://github.com/adriaanamd/ExamHub"
          primaryLabel="Frontend app"
          singleLabel="View code"
          multiLabel="View code"
          extraLinks={[
            {
              label: "Backend API",
              url: "https://github.com/adriaanamd/ExamHub-API",
            },
            {
              label: "GitLab backup",
              url: "https://gitlab.com/Thalanas110/examhub-backup",
            },
          ]}
          variant="card"
          onOpenChange={onOpenChange}
        />
      </div>,
    )

    const trigger = screen.getByRole("button", { name: /View code/i })
    expect(trigger).toHaveAttribute("aria-expanded", "false")

    await user.click(trigger)
    expect(trigger).toHaveAttribute("aria-expanded", "true")
    expect(onOpenChange).toHaveBeenLastCalledWith(true)

    const menu = screen.getByRole("menu", { name: /View code repositories/i })
    expect(menu).toBeInTheDocument()
    expect(screen.getByText("adriaanamd/ExamHub")).toBeInTheDocument()
    expect(screen.getByText("adriaanamd/ExamHub-API")).toBeInTheDocument()
    expect(screen.getByText("Thalanas110/examhub-backup")).toBeInTheDocument()

    await user.keyboard("{Escape}")
    expect(
      screen.queryByRole("menu", { name: /View code repositories/i }),
    ).not.toBeInTheDocument()
    expect(trigger).toHaveFocus()
    expect(onOpenChange).toHaveBeenLastCalledWith(false)

    await user.click(trigger)
    expect(
      screen.getByRole("menu", { name: /View code repositories/i }),
    ).toBeInTheDocument()

    fireEvent.pointerDown(screen.getByTestId("outside"))
    expect(
      screen.queryByRole("menu", { name: /View code repositories/i }),
    ).not.toBeInTheDocument()
  })
})
