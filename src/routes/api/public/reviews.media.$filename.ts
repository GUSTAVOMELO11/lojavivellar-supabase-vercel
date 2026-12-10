import { createFileRoute } from "@tanstack/react-router";
export const Route = createFileRoute("/api/public/reviews/media/$filename")({
  server: {
    handlers: {
      GET: async ({ params }) => {
        const { approvedReviewImageResponse } = await import("@/lib/review-submissions.server");
        return approvedReviewImageResponse(params.filename);
      },
    },
  },
});
