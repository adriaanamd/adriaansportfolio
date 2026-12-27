import { act, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import {
  LoadingScreen,
  THINKING_STEPS,
} from "../../portfolio-frontend/src/components/LoadingScreen"

describe("LoadingScreen", () => {
  afterEach(() => {
    vi.useRealTimers()
    vi.resetModules()
  })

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

  it("locks document scrolling while loading and restores it after exit", async () => {
    vi.useFakeTimers()
    vi.resetModules()

    const { AppLoadingGate } = await import(
      "../../portfolio-frontend/src/components/LoadingScreen"
    )

    render(<AppLoadingGate />)

    expect(document.documentElement.style.overflow).toBe("hidden")
    expect(document.body.style.overflow).toBe("hidden")

    act(() => {
      vi.advanceTimersByTime(2400)
    })

    // Still locked during fade-out exit transition
    expect(document.documentElement.style.overflow).toBe("hidden")
    expect(document.body.style.overflow).toBe("hidden")

    act(() => {
      vi.advanceTimersByTime(360)
    })

    expect(
      screen.queryByRole("status", { name: "Loading portfolio" }),
    ).not.toBeInTheDocument()
    expect(document.documentElement.style.overflow).toBe("")
    expect(document.body.style.overflow).toBe("")

    // Ensure fallback timer never re-triggers exiting/scroll-lock
    act(() => {
      vi.advanceTimersByTime(1000)
    })

    expect(
      screen.queryByRole("status", { name: "Loading portfolio" }),
    ).not.toBeInTheDocument()
    expect(document.documentElement.style.overflow).toBe("")
    expect(document.body.style.overflow).toBe("")
  })
})
