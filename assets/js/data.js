/* Product data. Names and descriptions live in copy.js under products/productDetail.
   occ = the occasions this piece is actually bought for; the collection page filters on it. */
window.SH_PRODUCTS = [
  { id: "petal-candle",  img: "p-candle",  price: 1450, colours: ["Blush","Ivory"], cats: ["home","gifts","new"], occ: ["birthday","thanks","home"], badge: "bestseller", tone: "blush" },
  { id: "rose-pendant",  img: "p-pendant", price: 2900, colours: ["Gold","Rose"],  cats: ["jewellery","gifts"], occ: ["birthday","wedding"], tone: "gold" },
  { id: "heart-dish",    img: "p-dish",    price: 950,  colours: ["Blush","Ivory"], cats: ["keepsakes","gifts","under-1000"], occ: ["thanks","wedding","home"], badge: "bestseller", tone: "blush" },
  { id: "ribbon-box",    img: "p-box",     price: 320,  colours: ["Blush"],        cats: ["gifts","under-1000","sets"], occ: ["birthday","thanks"], tone: "rose" },
  { id: "hammered-hoops",img: "p-hoops",   price: 1750, colours: ["Gold"],         cats: ["jewellery","gifts"], occ: ["birthday","wedding"], tone: "gold" },
  { id: "marble-tray",   img: "p-tray",    price: 1250, colours: ["Blush"],        cats: ["home","gifts"], occ: ["home","wedding"], tone: "blush" },
  { id: "everyday-set",  img: "p-set",     price: 2650, colours: ["Blush"],        cats: ["sets","gifts","new"], occ: ["birthday","baby"], badge: "new", tone: "blush" },
  { id: "silk-scarf",    img: "p-scarf",   price: 1100, colours: ["Blush","Ivory","Rose"], cats: ["gifts","new"], occ: ["birthday","thanks"], tone: "rose" },
  { id: "bud-vase",      img: "p-vase",    price: 890,  colours: ["Ivory"],        cats: ["home","under-1000","new"], occ: ["home","wedding"], tone: "ivory" },
  { id: "card-set",      img: "p-cards",   price: 420,  colours: ["Ivory"],        cats: ["gifts","under-1000"], occ: ["thanks","baby"], tone: "ivory" },
  { id: "pearl-drops",   img: "p-pearl",   price: 2100, colours: ["Gold"],         cats: ["jewellery","gifts"], occ: ["wedding","birthday"], tone: "gold" },
  { id: "candle-duo",    img: "p-duo",     price: 2300, colours: ["Blush","Ivory"], cats: ["home","sets","gifts"], occ: ["home","baby"], tone: "blush" }
];
window.SH_RAILS = {
  one: ["rose-pendant","hammered-hoops","everyday-set","petal-candle","pearl-drops","silk-scarf"],
  two: ["heart-dish","card-set","silk-scarf","candle-duo","marble-tray","bud-vase"]
};
