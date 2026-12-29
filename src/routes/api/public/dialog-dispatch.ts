import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/api/public/dialog-dispatch")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const ticket = /^Bearer ([a-f0-9-]{36})$/.exec(
          request.headers.get("authorization") ?? "",
        )?.[1];
        if (!ticket) return new Response(null, { status: 401 });
        const { dispatch } = await import("@/lib/dialog.server");
        return new Response(null, { status: (await dispatch(ticket)) ? 204 : 403 });
      },
    },
  },
});
