import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { describe, expect, it, vi } from "vitest"

import ImageLightbox from "../../portfolio-frontend/src/components/ImageLightbox"

describe("ImageLightbox", () => {
  it("renders nothing when image is null", () => {
    render(<ImageLightbox image={null} onClose={vi.fn()} />)
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument()
  })

  it("renders the picture dialog with metadata and closes on button, backdrop, and Escape", async () => {
    const user = userEvent.setup()
    const onClose = vi.fn()

    render(
      <ImageLightbox
        image={{
          src: "/example.png",
          alt: "Zippo screenshot",
          title: "Zippo",
          eyebrow: "Software engineering",
          caption: "Full storefront view",
          accent: "wine",
        }}
        onClose={onClose}
      />,
    )

    const dialog = screen.getByRole("dialog", { name: "Zippo" })
    expect(dialog).toBeInTheDocument()
    expect(screen.getByText("Software engineering")).toBeInTheDocument()
    expect(screen.getByText("Full storefront view")).toBeInTheDocument()
    expect(screen.getByAltText("Zippo screenshot")).toHaveAttribute(
      "src",
      "/example.png",
    )

    await user.click(
      screen.getByRole("button", { name: "Close picture preview" }),
    )
    await user.click(dialog)
    await user.keyboard("{Escape}")

    expect(onClose).toHaveBeenCalledTimes(3)
  })
})
