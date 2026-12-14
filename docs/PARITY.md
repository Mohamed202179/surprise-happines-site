# Parity — what was studied and how it was rebuilt

Reference: the Egypt storefront of the design reference studied in `STUDY-NOTES.md`.
Nothing from that site is present here: no name, logo, photography, copy or contact details.

## Homepage
| Section (reference) | Rebuilt as | Faithful? |
|---|---|---|
| Announcement bar, 34px, rotating message, close × | `.announcement` + `.ann__track`, three messages on a 6s rotation | yes |
| Header: utility row, large centered wordmark, nav row below, icons right; transparent over hero, collapses to 68px solid on scroll | `.site-header.is-clear` → `body.is-scrolled`; same three-row grid and collapse | yes, wordmark is the brand's mono lockup at 33px instead of a 92px serif logotype |
| Hero `calc(100vh - 72px)`, cover image, different mobile crop, centered copy, two buttons | `.hero`, 100svh capped 940px, `<picture>` mobile crop, two buttons (196px min) | yes, 3 slides instead of 1 (the reference component is an autoplay carousel with dots/arrows, it just ships one slide in this market) |
| Centered intro block, serif title, grey body, max 820px | `.intro` | yes, body capped at 700px |
| 3-up category grid, caption below, 8px gutter, 3-up on mobile too | `.cats__grid` | yes; square tiles on mobile |
| Section title + 4-up product rail | `.sec-title` + `.rail` | yes; mobile is 2-up with scroll-snap, arrows hidden |
| Split editorial 58/42 on cream, mirrored second instance | `.split` / `.split--flip` | yes |
| Service strip, 3 items | `.services` | yes |
| Footer, 4 link columns + copyright | `.site-footer` | yes, plus a "Say hello" contact column |
| First-visit newsletter modal, sticky subscribe bar | `.modal` (25s delay, once per session), `.nlbar` | yes |

## Product card
Cutout on white with wide margins, heart top-right, "N colours" pill, optional badge, name,
descriptor, serif price, black Quick Shop bar on hover. Rebuilt 1:1. **Changed:** the reference
swaps to a second photo of the same product on hover; the template has one photo per product, so
the swap was dropped rather than showing a different product.

## Collection page
Banner with breadcrumb + serif H1 + description and "Read more"; sticky white filter strip with
four dropdowns; results bar with italic count and a sort control; 4-up hairline grid; 2-up on
mobile. Filters actually filter (category, colour, price) and sort cycles through four orders.
**Changed:** the reference has five filters including material and size with counts; the template
shows four and omits counts.

## Product page
Cream header, thumbnail column, large stage with arrows, 420px info column (title, descriptor,
price, colour tiles with black selected border, pink "Ask an expert" block, delivery lines with
green dots, full-width black Add to bag, three-item service row, four accordions), related rail.
Rebuilt 1:1. **Changed:** thumbnails repeat the single product image; the reference has a video and
360° view, neither of which the template can fake.

## Search
Filter strip, results bar, 4-up grid, no banner. The template adds a real search field and a query
parameter; results are filtered client-side across the twelve products.

## Identity (all new)
- Mark: gift box with heart tag, drawn as inline SVG from the supplied logo, ink outline + rose fill.
- Wordmark: `surprise_happines` set in Space Mono, lowercase, underscore kept. Courier Prime was
  tested at 22/34/56px and read weak above 34px, so the mono face with more weight was used.
- Palette sampled from the logo: ink #25262B, rose #F45E7B, blush #FB9FAC, porcelain #FDF4F5.
  Ground is porcelain instead of the reference's #F0EEE4 ivory; hairlines are pink-tinted.
- Type: Cormorant Garamond (display, closest free analog to the reference's old-style serif),
  Jost (UI/body, geometric sans like the reference's), Space Mono (wordmark).
- Photography: 23 generated placeholder images — packshots as cutouts on white, lifestyle as
  soft-lit still lifes on pink marble. All original to this repo.

## Not built
- Checkout, account, wishlist persistence (the heart toggles, nothing is stored).
- Arabic RTL (copy is isolated in `copy.js` for that pass).
- Real product catalogue, prices or contact details.

## Identity (revised)
Structure above is unchanged. The first skin read as a different shop from the mark, so it was
rebuilt from the logo: hot pink, black outline, pale pink ground, polka dots and a chunky serif
display face. The layout, sections and flows are still the ones studied here. See README
"Identity".
