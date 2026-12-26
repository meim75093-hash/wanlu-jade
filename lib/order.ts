export const WHATSAPP_NUMBER = "84523946738";
export const WHATSAPP_LINK = `https://wa.me/${WHATSAPP_NUMBER}`;

export const ORDER_EVENT = "wanlu:open-order";

export type OrderEventDetail = {
  stoneId?: string;
};

/** Open the order sheet, optionally preselecting a stone. Client-side only. */
export function openOrder(stoneId?: string) {
  window.dispatchEvent(
    new CustomEvent<OrderEventDetail>(ORDER_EVENT, { detail: { stoneId } })
  );
}
