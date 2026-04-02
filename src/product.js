import { PRICE_USD } from "./price.js";

export const product = {
  id: "starter-plan",
  name: "Starter Plan",
  description: "A minimal product page used for GitHub editing demos.",
  priceUsd: PRICE_USD
};

export function formatPrice(priceUsd) {
  return `$${priceUsd}`;
}
