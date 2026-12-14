# surprise_happines — storefront template

A standalone storefront template for the shop, built from a structural study of the
reference site recorded in `docs/STUDY-NOTES.md`. The layout system is faithful to that
study; the identity (mark, wordmark, palette, type, photography, copy) is the brand's own.

## Identity
The skin is built from the logo, not from the reference: hot pink `#FD207D` for emphasis, the
outline black `#100E10` for ink and borders, pale pink `#FBA3C4` as the ground and as the polka
dot motif. Borders are 2px and shadows are hard offsets, so buttons, cards, chips and image
frames look drawn with the same pen as the mark. Display type is Fraunces (chunky serif), body is
DM Sans, micro-labels are Space Mono. Everything in `style.css` after the `IDENTITY LAYER` comment
is that skin; the rules above it are structure and grid.

## Run it
Static site, no build step. Open `index.html`, or serve the folder:

    python3 -m http.server 8080

## Pages
| File | Surface |
|---|---|
| `index.html` | homepage: announcement, header, hero carousel, intro, 3-up category grid, two product rails, two editorial splits, service strip, footer |
| `collection.html?c=gifts` | collection: category banner, filter bar, results bar, 4-up product grid (`?c=jewellery`, `home`, `keepsakes`, `sets`, `new`, `under-1000`) |
| `product.html?p=petal-candle` | product page: gallery, swatches, delivery, add to bag, accordions, related rail |
| `search.html?q=candle` | search results |

## Where things live
- `assets/js/copy.js` — **every visible string**. Add an `ar` block with the same keys and set
  `<html lang dir>` from it; the layout is the only thing that needs RTL work, not the copy.
- `assets/js/data.js` — products (price, colours, categories, image) and the rail running order.
- `assets/js/app.js` — header, mega menu, bag drawer, footer, product card, cart.
- `assets/js/pages.js` — per-page renderers and interactions.
- `assets/css/style.css` — design tokens at the top, then components, then two breakpoints (1024, 760).
- `assets/img/` — generated placeholder photography (see `docs/PARITY.md`).

## Known placeholders
- `hello@your-domain.example` in the footer is a reserved-domain placeholder. Replace it.
- Checkout is not implemented: the bag drawer is a UI shell.
- Copy, prices and product names are written for the template, not the real catalogue.
