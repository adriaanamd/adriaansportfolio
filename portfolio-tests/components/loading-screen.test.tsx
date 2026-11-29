import { render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import {
  LoadingScreen,
  THINKING_STEPS,
} from "../../portfolio-frontend/src/components/LoadingScreen"

describe("LoadingScreen", () => {
  it("renders all reasoning steps and active progress mid-load", () => {
    render(<LoadingScreen elapsedMs={900} />)

    const status = screen.getByRole("status", { name: "Loading portfolio" })
    expect(status).toBeInTheDocument()
    expect(status).toHaveClass("visible", "opacity-100")

    expect(screen.getByText("Reasoning")).toBeInTheDocument()
    expect(screen.getByText("Thinking 0.9s")).toBeInTheDocument()

    const listItems = screen.getAllByRole("listitem")
    expect(listItems).toHaveLength(THINKING_STEPS.length)
  })

  it("displays completed state and exit classes once finished", () => {
    render(<LoadingScreen isExiting elapsedMs={2400} />)

    const status = screen.getByRole("status", { name: "Loading portfolio" })
    expect(status).toHaveClass("invisible", "opacity-0")

    expect(screen.getByText("Ready")).toBeInTheDocument()
    expect(screen.getByText("Thought for 2.4s")).toBeInTheDocument()
  })
})
