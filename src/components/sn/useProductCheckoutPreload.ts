import { useCallback, useEffect, useRef } from "react";

type Preload = () => Promise<unknown>;

/** The caller can warm the route after verified cart intent; this never navigates. */
export function useProductCheckoutPreload(preload: Preload, intentOnly: boolean) {
  const started = useRef(false);
  const warm = useCallback(() => {
    if (started.current) return;
    started.current = true;
    void preload().catch(() => { started.current = false; });
  }, [preload]);

  useEffect(() => {
    if (intentOnly) return;
    const timer = setTimeout(warm, 2500);
    return () => clearTimeout(timer);
  }, [intentOnly, warm]);

  return warm;
}
