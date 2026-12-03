import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import {
  createMemoryHistory,
  createRootRoute,
  createRoute,
  createRouter,
  Outlet,
  RouterProvider,
} from "@tanstack/react-router"
import { beforeEach, describe, expect, it, vi } from "vitest"

import App from "../../portfolio-frontend/src/App"
import { getRouter } from "../../portfolio-frontend/src/router"
import { NotFound } from "../../portfolio-frontend/src/pages/not-found"
import { Route as RootRoute } from "../../portfolio-frontend/src/routes/__root"

function createAppTestRouter(initialEntry: string) {
  const rootRoute = createRootRoute({
    component: () => <Outlet />,
    notFoundComponent: NotFound,
  })

  const indexRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: "/",
    component: App,
  })

  return createRouter({
    routeTree: rootRoute.addChildren([indexRoute]),
    history: createMemoryHistory({
      initialEntries: [initialEntry],
    }),
  })
}

describe("application routing and 404 handling", () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it("disables automatic router and browser scroll restoration", () => {
    window.history.scrollRestoration = "auto"
    const router = getRouter()

    expect(router.options.scrollRestoration).toBe(false)
    expect(window.history.scrollRestoration).toBe("manual")
  })

  it("scrolls to the top on initial load without a hash, and scrolls to the section when a hash is present", async () => {
    const homeRouter = createAppTestRouter("/")
    await homeRouter.load()

    const { unmount } = render(<RouterProvider router={homeRouter} />)
    expect(window.scrollTo).toHaveBeenCalledWith({
      top: 0,
      behavior: "instant",
    })
    unmount()

    vi.clearAllMocks()

    const hashRouter = createAppTestRouter("/#stack")
    await hashRouter.load()

    render(<RouterProvider router={hashRouter} />)
    const stackSection = document.getElementById("stack")
    expect(stackSection).not.toBeNull()
    expect(stackSection?.scrollIntoView).toHaveBeenCalledWith({
      behavior: "instant",
    })
    expect(window.scrollTo).not.toHaveBeenCalled()
  })

  it("registers NotFound as the root route notFoundComponent", () => {
    const router = getRouter()

    expect(RootRoute.options.notFoundComponent).toBe(NotFound)
    expect(router.routeTree.options.notFoundComponent).toBe(NotFound)
  })

  it("renders the dedicated 404 page for unmatched routes and navigates back home", async () => {
    const user = userEvent.setup()
    const router = createAppTestRouter("/does-not-exist")
    await router.load()

    render(<RouterProvider router={router} />)

    expect(
      screen.getByRole("heading", {
        level: 1,
        name: /Off the flight chart\./i,
      }),
    ).toBeInTheDocument()
    expect(screen.getAllByText("/does-not-exist")).toHaveLength(2)

    await user.click(screen.getByRole("link", { name: /Back to portfolio/i }))

    expect(
      await screen.findByRole("heading", {
        level: 1,
        name: /I’m Adriaan/i,
      }),
    ).toBeInTheDocument()
    expect(router.state.location.pathname).toBe("/")
  })

  it("renders the 404 page on /404 and renders the archive view on /?page=archive", async () => {
    const notFoundRouter = createAppTestRouter("/404")
    await notFoundRouter.load()

    const { unmount } = render(<RouterProvider router={notFoundRouter} />)
    expect(
      screen.getByRole("heading", {
        level: 1,
        name: /Off the flight chart\./i,
      }),
    ).toBeInTheDocument()
    unmount()

    const archiveRouter = createAppTestRouter("/?page=archive")
    await archiveRouter.load()

    render(<RouterProvider router={archiveRouter} />)
    expect(
      screen.getByRole("heading", {
        level: 1,
        name: /More significant builds & QA work\./i,
      }),
    ).toBeInTheDocument()
  })
})
