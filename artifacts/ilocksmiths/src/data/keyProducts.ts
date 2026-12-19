// ABS master series key ordering. Used by the order page AND by the server
// (api/checkout.ts), which always prices from this file, never from the browser.
// Keep this file free of React/icon imports.
//
// We only supply keys for ABS master series systems installed by iLocksmiths.

export const ORDER_PATH = "/order-abs-master-keys";

/** Key price before VAT, in pence. */
export const KEY_NET_PENCE = 1500;
/** VAT on one key, in pence (20%). */
export const KEY_VAT_PENCE = 300;
/** Key price including VAT, in pence. */
export const KEY_PRICE_PENCE = KEY_NET_PENCE + KEY_VAT_PENCE;
/** Delivery per order, including VAT, in pence. Delivery only, no collection. */
export const DELIVERY_PENCE = 1000;
export const MAX_KEYS = 20;

export const KEY_TYPES = [
  { id: "user", name: "User key", hint: "Opens only its own door." },
  { id: "sub-master", name: "Sub-master key", hint: "Opens a group of doors." },
  { id: "master", name: "Master key", hint: "Opens every door on the system." },
] as const;
export type KeyTypeId = (typeof KEY_TYPES)[number]["id"];

export const findKeyType = (id: string) => KEY_TYPES.find((t) => t.id === id);

export const orderTotalPence = (quantity: number) => KEY_PRICE_PENCE * quantity + DELIVERY_PENCE;

export const formatPence = (p: number) => `£${(p / 100).toFixed(2)}`;

export const DELIVERY_TIMES =
  "Orders take 1–2 working days to cut and check. Order before 1pm and we start your order the same working day. Once cut, keys are sent by next working day delivery.";
