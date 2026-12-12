/** Stable, isolated reference; never use customer data or a new UUID on retries. */
export const wooviReference = (storeId: string, orderId: string) => `woovi:${storeId}:${orderId}`;
