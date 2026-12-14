# Study notes — reference site

Reference: `eg.swarovski.com.kw` (en_EG), read at 1440 and 390 on 13–14 Dec 2026 from the live
page, its HTML, its CSS bundle and computed styles. Structure only; nothing was copied.

## Page order (homepage, 5,281px tall at 1440)
1. Announcement bar, black, 34px, centered message, close × at left; rotates between messages.
2. Header, 199px at top, transparent over the hero: utility row (country | Stores … Log in |
   wishlist), very large centered wordmark, nav row (New in, Jewellery, Gifts, World of …) with
   search and bag right. On scroll it collapses to a 64px solid bar: small wordmark left, nav
   center, icons right.
3. Hero: `calc(100vh - 72px)`, object-fit cover, different crop on mobile. Content centered:
   50px serif title, 18px/300 subtitle, two 230×40 buttons (solid + 1px outline). Slick
   carousel, autoplay on, infinite, dots + arrows, pause-on-hover off; one slide on this market
   so it renders static.
4. Info block: centered, max 820px, 21px serif title (47px above 1450), 18px/21.6 #636363 body.
5. Category grid: 3 columns on desktop and mobile, 468×360 image, 32px caption strip, 14px.
6. Section title + product rail: 4 cards visible, 349×412.
7. Split editorial 1,019px tall: 58% image / 42% text on cream, eyebrow caps, 30px serif title,
   14px body, black 270×36 button. Second instance mirrors.
8. Product rail with heading and "Shop all" link.
9. Second split editorial.
10. Service strip: three icon items.
11. Footer: 4 link columns, 16px semibold headings, 14px #717171 links on 42px rows, socials,
    copyright.
Plus: first-visit newsletter modal (split image/text, 10% off) and a dismissible sticky
subscribe bar.

## Card anatomy
White card, 1px hairline, product cutout on white with ~40px margins, heart top-right, "N Colors"
pill bottom-left, optional "Bestseller" label, 14px name, 13px grey descriptor, serif price.
Hover: black "Quick Shop" bar rises over the image base; a second image swaps in.

## Type, colour, spacing
- body 14/21; nav 14px letter-spacing 0.35px; hero 50/60 serif; subtitle 18/21.6 300;
  section title 21/29.4 serif (47 above 1450); card 14/21; editorial 30/45; footer head 16 semibold.
- Ground #F0EEE4, ink #001022/#000, secondary #636363, muted #717171, hairline #D1D0CE,
  badge #E4E2D6. Cards and filter bar pure white. No shadows except hero text-shadow.
- 3-column grids flush (8px gutter, no gap between rows); 17–25px between blocks; container
  gutters 15px, content max 1,395px; breakpoints 576 / 760 / 1025 / 1450 / 1920.

## Mobile (390)
Announcement bar; hamburger + location left, wishlist/search/bag right; centered wordmark ~40px;
nav hidden. Hero full-bleed portrait crop, 32px serif title, two stacked full-width buttons.
Menu: full-screen white panel, × close, rows with chevrons, then an icon group (Wishlist, Log in,
Stores, country). A row slides to a submenu: × + centered title, "Back | Discover All", sub-links,
promo tile. Category grid stays 3-up. Sticky subscribe bar.

## Collection page
Transparent header over a 300px category banner: breadcrumb, 48px serif H1, 2-line description
with "Read more". White filter strip with 5 dropdowns (Category, Color, Material, Size, Price).
Results bar ("164 Results" italic serif left, "Sort By: Recommended" right) on cream. 4-up grid
with hairlines. Mobile: banner, title, description, "Filters | 164 Results" + "Sort By" bar, 2-up.

## Product page
Cream header (not transparent). Thumbnail column far left, 550×570 main image with arrows,
420px info column: 24px serif title, descriptor, price, colour swatches as 74px bordered image
tiles (selected 2px black), pale pink "Ask an expert" block, delivery lines with green dots,
full-width black Add to bag, 3-item service row, then accordions (Description & details,
Shipping & returns, Care, Gift services) and a related rail. Mobile adds a sticky add-to-bag.

## Search results
Same header and filter strip, results bar, 4-up grid; no banner and no H1.
