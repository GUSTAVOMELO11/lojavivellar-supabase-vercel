import { QueryClient } from "@tanstack/react-query";
import { createRouter } from "@tanstack/react-router";
import { routeTree } from "./routeTree.gen";

export const getRouter = () => {
  const queryClient = new QueryClient();
  let initialPath = typeof window === "undefined" ? undefined : window.location.pathname;

  return createRouter({
    routeTree,
    context: { queryClient },
    scrollRestoration: ({ location }) => {
      // The SSR document is already scrollable before the router mounts. Don't
      // overwrite a real gesture on first paint. Later navigations restore normally.
      const first = initialPath;
      initialPath = undefined;
      return !(
        first?.startsWith("/produto/") &&
        first === location.pathname &&
        !location.hash &&
        window.scrollY > 0
      );
    },
    defaultPreloadStaleTime: 0,
    defaultPreload: "intent",
  });
};
