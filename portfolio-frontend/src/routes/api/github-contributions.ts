import { createFileRoute } from "@tanstack/react-router"
import { handleGitHubContributionsRequest } from "../../lib/github-contributions-server"

export const Route = createFileRoute("/api/github-contributions")({
  server: {
    handlers: {
      GET: ({ request }) => handleGitHubContributionsRequest(request),
    },
  },
})
