import { formatPrice, product } from "./product.js";

export function renderProductCard(item) {
  return `
    <section class="card">
      <p class="eyebrow">Demo Product</p>
      <h1>${item.name}</h1>
      <p>${item.description}</p>
      <div class="price">${formatPrice(item.priceUsd)} USD</div>
    </section>
  `;
}

if (typeof document !== "undefined") {
  const app = document.querySelector("#app");

  if (app) {
    app.innerHTML = renderProductCard(product);
  }
}
