import { syncUtmifyOrder } from './utmify.server';
import { finishServerTask } from './server-task-lifetime.server';

/** Keep analytics alive after the response only when the request's runtime supports it. */
export async function finishPixTracking(orderId: string): Promise<'background' | 'inline'> {
  return finishServerTask(async () => {
    const started = Date.now();
    try {
      await syncUtmifyOrder(orderId);
    } catch { /* Analytics failures never invalidate a persisted Pix. */ }
    console.info('[pix] tracking_complete', { order_id: orderId, utmify_ms: Date.now() - started });
  });
}
