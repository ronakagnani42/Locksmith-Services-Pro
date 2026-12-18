// Key ordering catalogue. Used by the order page AND by the server
// (api/checkout.ts), which always prices from this file, never from
// the browser. Keep this file free of React/icon imports.
//
// ⚠️ PRICES ARE PLACEHOLDERS until the client confirms them.

export type KeyProductId = "house-key" | "car-key" | "fob" | "cylinder";

export type KeyProduct = {
  id: KeyProductId;
  name: string;
  description: string;
  /** Price per item in pence (GBP). */
  pricePence: number;
  /** Ask for vehicle make / model / year. */
  vehicle: boolean;
  /** Ask for door/lock details (e.g. cylinder size). */
  lockDetails: boolean;
  maxQty: number;
};

export const KEY_PRODUCTS: KeyProduct[] = [
  {
    id: "house-key",
    name: "House key copy",
    description: "Cut to code or from a photo of your key. Standard and high-security keys.",
    pricePence: 1500,
    vehicle: false,
    lockDetails: false,
    maxQty: 10,
  },
  {
    id: "car-key",
    name: "Car key",
    description: "Replacement or spare car key, cut and programmed to your vehicle.",
    pricePence: 14900,
    vehicle: true,
    lockDetails: false,
    maxQty: 3,
  },
  {
    id: "fob",
    name: "Fob or remote",
    description: "Door entry fobs, garage and gate remotes, and car key fobs.",
    pricePence: 3500,
    vehicle: false,
    lockDetails: false,
    maxQty: 10,
  },
  {
    id: "cylinder",
    name: "Lock cylinder",
    description: "Anti-snap euro cylinder supplied with keys. Tell us the size or send a photo.",
    pricePence: 4500,
    vehicle: false,
    lockDetails: true,
    maxQty: 5,
  },
];

/** Flat delivery charge in pence (tracked UK delivery). */
export const DELIVERY_PENCE = 495;

export const findKeyProduct = (id: string) => KEY_PRODUCTS.find((p) => p.id === id);

export const formatPence = (p: number) => `£${(p / 100).toFixed(2)}`;
