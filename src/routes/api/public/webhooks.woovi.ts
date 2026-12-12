import { createFileRoute } from "@tanstack/react-router";
export const Route = createFileRoute("/api/public/webhooks/woovi")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const { handleWooviWebhook } = await import("@/lib/payments/woovi-webhook.server");
        return handleWooviWebhook(request);
      },
    },
  },
});
