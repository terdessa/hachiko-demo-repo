# Demo Repo

Tiny storefront demo for GitHub edit workflows.

The intended future task is simple: update the product price from `$15` to `$20`.

The only file that needs editing is `src/price.js`.

## Structure

- `src/price.js`: single source of truth for the price constant
- `src/product.js`: product data wired to the price constant
- `src/render.js`: renders the product card into the page
- `index.html`: static entry page

## Run locally

Open `index.html` in a browser, or serve the folder with any static file server.
