import { createFileRoute } from "@tanstack/react-router";
export const Route = createFileRoute("/api/public/webhooks/getnet")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const { handleGetnetWebhook } = await import("@/lib/payments/getnet-webhook.server");
        return handleGetnetWebhook(request);
      },
    },
  },
});
