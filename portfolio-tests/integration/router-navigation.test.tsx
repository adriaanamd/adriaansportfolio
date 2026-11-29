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
import { describe, expect, it } from "vitest"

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
