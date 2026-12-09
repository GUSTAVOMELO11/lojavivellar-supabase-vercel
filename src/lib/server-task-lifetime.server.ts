import { getRequest } from '@tanstack/react-start/server';

/** Extend the real request lifetime, or await the same job when unsupported. */
export async function finishServerTask(run: () => Promise<unknown>): Promise<'background' | 'inline'> {
  let request: (Request & { waitUntil?: (task: Promise<unknown>) => void }) | undefined;
  try { request = getRequest(); } catch { /* Jobs/tests without an active request use inline delivery. */ }
  const task = Promise.resolve().then(run).catch(() => undefined);
  if (typeof request?.waitUntil === 'function') {
    try { request.waitUntil(task); return 'background'; }
    catch { /* Await the same task rather than issuing a second request. */ }
  }
  await task;
  return 'inline';
}
