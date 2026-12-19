import { createFileRoute } from "@tanstack/react-router";
export const Route = createFileRoute("/api/public/webhooks/ironpay")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const { handleIronpayWebhook } = await import("@/lib/payments/ironpay-webhook.server");
        return handleIronpayWebhook(request);
      },
    },
  },
});
