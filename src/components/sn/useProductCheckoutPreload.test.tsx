import { act, renderHook } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { useProductCheckoutPreload } from "./useProductCheckoutPreload";

afterEach(() => vi.useRealTimers());

it("does not prepare checkout from a timer on the sewing page; warms once after cart intent", () => {
  vi.useFakeTimers();
  const prepare = vi.fn(async () => undefined);
  const { result } = renderHook(() => useProductCheckoutPreload(prepare, true));
  act(() => void vi.advanceTimersByTime(8000));
  expect(prepare).not.toHaveBeenCalled();
  act(() => { result.current(); result.current(); });
  expect(prepare).toHaveBeenCalledTimes(1);
});

it("preserves the existing timer on other pages", () => {
  vi.useFakeTimers();
  const prepare = vi.fn(async () => undefined);
  renderHook(() => useProductCheckoutPreload(prepare, false));
  act(() => void vi.advanceTimersByTime(2499));
  expect(prepare).not.toHaveBeenCalled();
  act(() => void vi.advanceTimersByTime(1));
  expect(prepare).toHaveBeenCalledTimes(1);
});
