import { createFileRoute } from "@tanstack/react-router";
export const Route = createFileRoute("/api/public/reviews/submit")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const { submitProductReviewRequest } = await import("@/lib/review-submissions.server");
        return submitProductReviewRequest(request);
      },
    },
  },
});
