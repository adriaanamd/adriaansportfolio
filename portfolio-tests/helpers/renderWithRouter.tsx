import type { ReactNode } from "react"
import { render } from "@testing-library/react"
import {
  createMemoryHistory,
  createRootRoute,
  createRoute,
  createRouter,
  Outlet,
  RouterProvider,
} from "@tanstack/react-router"

type RenderWithRouterOptions = {
  initialEntry?: string
  notFoundComponent?: () => ReactNode
}

/**
 * Renders UI inside an isolated TanStack Router instance backed by memory history.
 * Resolves async initial route loading before returning so queries can run immediately.
 */
export async function renderWithRouter(
  ui: ReactNode,
  { initialEntry = "/", notFoundComponent }: RenderWithRouterOptions = {},
) {
  const rootRoute = createRootRoute({
    component: () => <Outlet />,
    notFoundComponent,
  })

  const indexRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: "/",
    component: () => <>{ui}</>,
  })

  const catchAllRoute =
    notFoundComponent !== undefined
      ? null
      : createRoute({
          getParentRoute: () => rootRoute,
          path: "$",
          component: () => <>{ui}</>,
        })

  const routeTree = catchAllRoute
    ? rootRoute.addChildren([indexRoute, catchAllRoute])
    : rootRoute.addChildren([indexRoute])

  const router = createRouter({
    routeTree,
    history: createMemoryHistory({
      initialEntries: [initialEntry],
    }),
  })

  await router.load()

  const result = render(<RouterProvider router={router} />)

  return {
    ...result,
    router,
  }
}
