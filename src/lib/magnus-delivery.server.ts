import { finishServerTask } from './server-task-lifetime.server';
import { syncMagnusOrder } from './magnus.server';

export function finishMagnusDelivery(orderId: string) {
  return finishServerTask(() => syncMagnusOrder(orderId));
}
