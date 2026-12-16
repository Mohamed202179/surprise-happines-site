/* ==========================================================================
   surprise_happines — copy deck (English)
   Every visible string on the site lives in this file. An Arabic RTL pass is a
   translation job: add an "ar" block with the same keys and set
   <html lang/dir> from it. Nothing else needs to change.
   ========================================================================== */
/* Shipping: one place for the line, shared with copy-v2.js.
   Change it here and it changes everywhere in the English copy. */
const SHIP_EN = "Shipping to all governorates";
const SHIPNOTE_EN = "Every governorate in Egypt, from Aswan to Alexandria.";

window.SH_COPY = {
  en: {
    dir: "ltr",
    lang: "en",

    brand: {
      wordmark: "surprise_happines",
      tagline: "Gifts that arrive already loved",
      markAlt: "surprise_happines gift box mark"
    },

    a11y: {
      skip: "Skip to content",
      openMenu: "Open menu",
      closeMenu: "Close menu",
      close: "Close",
      previous: "Previous",
      next: "Next",
      slide: "Slide",
      back: "Back",
      home: "Home"
    },

    intro: { skip: "Skip" },

    announcement: [
      "Free delivery, on every order",
      "Ribbon, tissue and a tag in our ink",
      SHIP_EN
    ],

    header: {
      stores: "Stores",
      account: "Log in",
      wishlist: "Wishlist",
      bag: "Bag",
      search: "Search",
      menu: "Menu",
      searchPlaceholder: "Search gifts, jewellery, candles",
      searchRecent: "Recent searches",
      searchSuggestions: "Popular right now",
      searchSuggestionsList: ["Gift boxes under 1,000 EGP", "Rose quartz", "Wedding gifts", "Scented candles"],
      searchSubmit: "Search",
      searchClear: "Clear",
      country: "Egypt",
      currency: "EGP"
    },

    nav: [
      {
        label: "New in",
        href: "collection.html?c=new"
      },
      {
        label: "Gifts",
        href: "collection.html?c=gifts",
        mega: {
          columns: [
            { title: "By occasion", links: [
              { label: "Birthday gifts", href: "collection.html?c=gifts" },
              { label: "Anniversary gifts", href: "collection.html?c=gifts" },
              { label: "Wedding gifts", href: "collection.html?c=gifts" },
              { label: "New baby", href: "collection.html?c=gifts" },
              { label: "Thank you", href: "collection.html?c=gifts" },
              { label: "Just because", href: "collection.html?c=gifts" }
            ]},
            { title: "By recipient", links: [
              { label: "For her", href: "collection.html?c=gifts" },
              { label: "For him", href: "collection.html?c=gifts" },
              { label: "For couples", href: "collection.html?c=gifts" },
              { label: "For friends", href: "collection.html?c=gifts" },
              { label: "For colleagues", href: "collection.html?c=gifts" }
            ]},
            { title: "By price", links: [
              { label: "Under 1,000 EGP", href: "collection.html?c=under-1000" },
              { label: "1,000 – 2,500 EGP", href: "collection.html?c=gifts" },
              { label: "2,500 – 5,000 EGP", href: "collection.html?c=gifts" },
              { label: "Above 5,000 EGP", href: "collection.html?c=gifts" }
            ]},
            { title: "Gifting services", links: [
              { label: "Gift wrapping", href: "collection.html?c=gifts" },
              { label: "Handwritten note", href: "collection.html?c=gifts" },
              { label: "Gift sets", href: "collection.html?c=sets" },
              { label: "Corporate gifting", href: "collection.html?c=gifts" }
            ]}
          ],
          promo: {
            title: "The Ribbon Edit",
            text: "Wrapped, tagged and ready to give.",
            cta: "Shop the edit",
            href: "collection.html?c=gifts",
            img: "promo"
          }
        }
      },
      {
        label: "Jewellery",
        href: "collection.html?c=jewellery",
        mega: {
          columns: [
            { title: "Necklaces", links: [
              { label: "Pendants", href: "collection.html?c=jewellery" },
              { label: "Fine chains", href: "collection.html?c=jewellery" },
              { label: "Chokers", href: "collection.html?c=jewellery" }
            ]},
            { title: "Earrings", links: [
              { label: "Studs", href: "collection.html?c=jewellery" },
              { label: "Hoops", href: "collection.html?c=jewellery" },
              { label: "Drops", href: "collection.html?c=jewellery" }
            ]},
            { title: "Bracelets & rings", links: [
              { label: "Bangles", href: "collection.html?c=jewellery" },
              { label: "Chain bracelets", href: "collection.html?c=jewellery" },
              { label: "Stacking rings", href: "collection.html?c=jewellery" },
              { label: "Statement rings", href: "collection.html?c=jewellery" }
            ]},
            { title: "Collections", links: [
              { label: "Rose Quartz", href: "collection.html?c=jewellery" },
              { label: "Everyday Gold", href: "collection.html?c=jewellery" },
              { label: "Pearl Edit", href: "collection.html?c=jewellery" }
            ]}
          ],
          promo: {
            title: "Rose Quartz",
            text: "A soft stone for a loud year.",
            cta: "Discover",
            href: "collection.html?c=jewellery",
            img: "cat-jewellery"
          }
        }
      },
      {
        label: "Home & candles",
        href: "collection.html?c=home",
        mega: {
          columns: [
            { title: "Candles", links: [
              { label: "Scented candles", href: "collection.html?c=home" },
              { label: "Travel candles", href: "collection.html?c=home" },
              { label: "Candle duos", href: "collection.html?c=home" }
            ]},
            { title: "Home", links: [
              { label: "Trinket trays", href: "collection.html?c=home" },
              { label: "Keepsake dishes", href: "collection.html?c=keepsakes" },
              { label: "Bud vases", href: "collection.html?c=home" }
            ]},
            { title: "Refills & care", links: [
              { label: "Candle refills", href: "collection.html?c=home" },
              { label: "Care guide", href: "collection.html?c=home" }
            ]}
          ],
          promo: {
            title: "Slow evenings",
            text: "Fig, rose and a little quiet.",
            cta: "Shop candles",
            href: "collection.html?c=home",
            img: "cat-candles"
          }
        }
      },
      {
        label: "Our world",
        href: "collection.html?c=keepsakes",
        mega: {
          columns: [
            { title: "The shop", links: [
              { label: "Our story", href: "collection.html?c=keepsakes" },
              { label: "How we wrap", href: "collection.html?c=gifts" },
              { label: "The studio", href: "collection.html?c=keepsakes" }
            ]},
            { title: "Read", links: [
              { label: "Journal", href: "collection.html?c=keepsakes" },
              { label: "Gift guides", href: "collection.html?c=gifts" },
              { label: "Care guide", href: "collection.html?c=home" }
            ]},
            { title: "Help", links: [
              { label: "Delivery & returns", href: "collection.html?c=keepsakes" },
              { label: "Contact", href: "collection.html?c=keepsakes" }
            ]}
          ],
          promo: {
            title: "Inside the studio",
            text: "How every box gets its ribbon.",
            cta: "Read the journal",
            href: "collection.html?c=keepsakes",
            img: "edit-1"
          }
        }
      }
    ],

    home: {
      hero: [
        {
          eyebrow: "Gifting, sorted",
          title: "The present they keep",
          subtitle: "Wrapped in ribbon, tagged by hand, with your card written in ink.",
          primary: "Shop gifts",
          secondary: "The new edit"
        },
        {
          eyebrow: "New this week",
          title: "Soft things, small boxes",
          subtitle: "Porcelain, pearl and a little pink. Ready to be given.",
          primary: "Shop new in",
          secondary: "See the edit"
        },
        {
          eyebrow: "Under 1,000 EGP",
          title: "Small gifts, properly wrapped",
          subtitle: "Because the box matters as much as what is inside.",
          primary: "Shop under 1,000",
          secondary: "Gift wrapping"
        }
      ],
      intro: {
        title: "Gifts that arrive already loved",
        body: "We choose small, well-made things — porcelain, pearl, candlelight — and wrap every order the way we would wrap it for a friend. Ribbon, tissue, a tag with your words in ink."
      },
      categories: {
        title: "Shop by category",
        items: [
          { label: "Gift boxes", href: "collection.html?c=gifts", img: "cat-gifts" },
          { label: "Jewellery", href: "collection.html?c=jewellery", img: "cat-jewellery" },
          { label: "Candles", href: "collection.html?c=home", img: "cat-candles" },
          { label: "Keepsakes", href: "collection.html?c=keepsakes", img: "cat-keepsakes" },
          { label: "Gift sets", href: "collection.html?c=sets", img: "cat-sets" },
          { label: "New in", href: "collection.html?c=new", img: "cat-new" }
        ]
      },
      railOne: { title: "The stars of the season" },
      railOneLink: "Shop all",
      editorialOne: {
        eyebrow: "The ribbon edit",
        title: "Wrapped before you ask",
        body: "Every order leaves the studio in blush paper, satin ribbon and a hand-written tag. Add your message at checkout and we will write it in ink.",
        cta: "Shop the edit",
        img: "edit-1"
      },
      railTwo: { title: "Small things, kept" },
      editorialTwo: {
        eyebrow: "Bestsellers",
        title: "The ones that go first",
        body: "Candle, dish, pendant — the three things our customers come back for, and the three we keep wrapping.",
        cta: "Shop bestsellers",
        img: "edit-2"
      },
      services: [
        { title: "Free delivery", text: "On every order, across Egypt" },
        { title: "14 days to change your mind", text: "Returns and exchanges, no questions" },
        { title: "Need a hand?", text: "Message us on WhatsApp, 10am – 8pm" }
      ]
    },

    collection: {
      breadcrumb: ["Home", "Gifts"],
      title: "Gifts",
      description: "Small, well-made things for birthdays, weddings, thank-yous and the days that need one. Every order arrives wrapped in ribbon with a hand-written tag.",
      readMore: "Read more",
      readLess: "Read less",
      filters: "Filters",
      filterGroups: [
        { key: "category", label: "Category", options: ["Gift boxes", "Jewellery", "Candles", "Keepsakes", "Gift sets", "New in"] },
        { key: "colour", label: "Colour", options: ["Blush", "Ivory", "Gold", "Rose", "Black"] },
        { key: "material", label: "Material", options: ["Porcelain", "Silk", "Glass", "Brass", "Gold-plated", "Freshwater pearl"] },
        { key: "price", label: "Price", options: ["Under 1,000 EGP", "1,000 – 2,500 EGP", "2,500 – 5,000 EGP", "Above 5,000 EGP"] }
      ],
      reset: "Reset",
      apply: "Show results",
      sortLabel: "Sort by",
      sortOptions: ["Recommended", "Price, low to high", "Price, high to low", "Newest"],
      resultsOne: "result",
      resultsMany: "results",
      empty: "Nothing here yet. Try another filter."
    },

    product: {
      breadcrumb: ["Home", "Gifts", "Petal Candle"],
      wishlist: "Add to wishlist",
      colour: "Colour",
      quantity: "Quantity",
      addToBag: "Add to bag",
      inStock: "In stock",
      deliveryTitle: "Home delivery to Cairo",
      deliveryNote: "Available within 2–3 days",
      pickupTitle: "Collect from the studio",
      pickupNote: "Ready in 45 minutes, Zamalek",
      detailsTitle: "Description & details",
      shippingTitle: "Delivery & returns",
      shippingBody: SHIP_EN + ", cash on delivery. Returns and exchanges are accepted within 14 days, unworn and in their original packaging. Personalised and opened candles cannot be returned.",
      careTitle: "Care",
      careBody: "Keep jewellery away from perfume, chlorine and water. Wipe porcelain by hand. Trim candle wicks to 5mm before each burn and never leave one unattended.",
      giftTitle: "Gift services",
      giftBody: "Every order includes blush paper, satin ribbon and a hand-written tag at no extra cost. Add a message at checkout, or ask us to leave the price off the packing slip.",
      related: "You might also like",
      articleNo: "Article no.",
      colourLabel: "Colour",
      materialLabel: "Material",
      sizeLabel: "Size",
      expertTitle: "Ask an expert",
      expertBody: "Not sure which scent or size? We will help you pick.",
      expertCta: "Message us"
    },

    search: {
      title: "Search",
      resultsFor: "Results for",
      noResults: "No results for that search. Try a broader word, or browse the gift edit.",
      suggestion: "Try: candle, pendant, gift box"
    },

    bag: {
      title: "Your bag",
      empty: "Your bag is empty.",
      emptyCta: "Shop gifts",
      subtotal: "Subtotal",
      shipping: SHIP_EN,
      checkout: "Checkout",
      remove: "Remove",
      note: "Wrapped in ribbon, tagged by hand."
    },

    newsletter: {
      title: "Sign up and get 10% off",
      body: "First look at new arrivals, gift guides and the occasional early access. No more than twice a month.",
      placeholder: "Email",
      submit: "Sign up",
      legal: "By signing up you agree to our terms. Unsubscribe any time.",
      thanks: "You're on the list.",
      codeLabel: "Your 10% code",
      code: "SURPRISE10",
      codeNote: "Quote it when you order and we'll take 10% off your first order.",
      sending: "Sending...",
      error: "That didn't go through. Try again in a moment."
    },

    footer: {
      columns: [
        { title: "Shop", links: [
          { label: "New in", href: "collection.html?c=new" },
          { label: "Gifts", href: "collection.html?c=gifts" },
          { label: "Jewellery", href: "collection.html?c=jewellery" },
          { label: "Home & candles", href: "collection.html?c=home" },
          { label: "Gift sets", href: "collection.html?c=sets" }
        ]},
        { title: "Help", links: [
          { label: "Delivery & returns", href: "collection.html?c=keepsakes" },
          { label: "Care guide", href: "collection.html?c=home" },
          { label: "Size guide", href: "collection.html?c=jewellery" },
          { label: "Track your order", href: "collection.html?c=keepsakes" },
          { label: "Contact", href: "collection.html?c=keepsakes" }
        ]},
        { title: "About", links: [
          { label: "Our story", href: "collection.html?c=keepsakes" },
          { label: "How we wrap", href: "collection.html?c=gifts" },
          { label: "The studio", href: "collection.html?c=keepsakes" },
          { label: "Journal", href: "collection.html?c=keepsakes" }
        ]},
        { title: "Visit", links: [
          { label: "The studio, Zamalek", href: "collection.html?c=keepsakes" },
          { label: "Opening hours", href: "collection.html?c=keepsakes" },
          { label: "Corporate gifting", href: "collection.html?c=gifts" }
        ]}
      ],
      contactTitle: "Say hello",
      contactEmail: "hello@your-domain.example",
      contactNote: "Placeholder address — replace in assets/js/copy.js. We answer within a working day.",
      socialLabels: { instagram: "Instagram", tiktok: "TikTok", facebook: "Facebook" },
      legal: "© 2026 surprise_happines. All rights reserved.",
      legalLinks: ["Terms", "Privacy", "Cookies"],
      currencyNote: "Prices in Egyptian pounds, VAT included."
    },

    products: {
      "petal-candle": { name: "Petal Candle", desc: "Scented candle, Rose & Peony, 220g" },
      "rose-pendant": { name: "Rose Quartz Pendant", desc: "Rose quartz, gold-plated, 45 cm" },
      "heart-dish": { name: "Heart Keepsake Dish", desc: "Hand-glazed ceramic, blush" },
      "ribbon-box": { name: "Ribbon Gift Box", desc: "Wrapped, satin ribbon, small" },
      "hammered-hoops": { name: "Hammered Hoops", desc: "Gold-plated, 18 mm" },
      "marble-tray": { name: "Marble Trinket Tray", desc: "Brass rim, blush marble" },
      "everyday-set": { name: "The Everyday Set", desc: "Candle, dish and card" },
      "silk-scarf": { name: "Silk Hair Scarf", desc: "Hand-rolled silk, blush" },
      "bud-vase": { name: "Porcelain Bud Vase", desc: "Glazed porcelain, ivory" },
      "card-set": { name: "Letterpress Card Set", desc: "Eight cards, cream" },
      "pearl-drops": { name: "Pearl Drop Earrings", desc: "Freshwater pearl, gold-plated" },
      "candle-duo": { name: "Wrapped Candle Duo", desc: "Two candles, fig & rose" }
    },

    productDetail: {
      "petal-candle": {
        body: "Hand-poured in small batches, this candle opens on rose and peony and settles into soft musk. The frosted glass vessel is made to be kept and refilled.",
        material: "Soy wax, frosted glass", size: "220g, 45 hour burn"
      },
      "rose-pendant": {
        body: "A single polished rose quartz on a fine gold-plated chain. Cut to sit just below the collarbone, light enough to forget you are wearing it.",
        material: "Rose quartz, 18k gold-plated brass", size: "45 cm chain, 8 mm stone"
      },
      "heart-dish": {
        body: "Thrown and glazed by hand in a small Cairo studio, so no two dishes sit exactly the same. Made for rings, earrings and the things you take off at night.",
        material: "Glazed stoneware", size: "9 × 9 cm"
      },
      "ribbon-box": {
        body: "A small box in blush paper, tied with satin ribbon and finished with a tag. Add it to any order and we will pack the gift inside.",
        material: "Recycled paper, satin ribbon", size: "12 × 12 × 6 cm"
      },
      "hammered-hoops": {
        body: "Light, hammered hoops with a soft shine that catches candlelight. Gold-plated over brass, with a hinged closure that stays put.",
        material: "18k gold-plated brass", size: "18 mm"
      },
      "marble-tray": {
        body: "A shallow oval tray in blush marble with a thin brass rim. For the hallway, the bedside, the corner of a desk.",
        material: "Marble, brass", size: "16 × 10 cm"
      },
      "everyday-set": {
        body: "Our three most-gifted pieces in one box: the Petal Candle, the Heart Keepsake Dish and a letterpress card for your message.",
        material: "Soy wax, stoneware, cotton paper", size: "Gift boxed"
      },
      "silk-scarf": {
        body: "A square of mulberry silk with a hand-rolled edge, in a blush that flatters everyone. Wear it in the hair, at the neck, or tied to a bag.",
        material: "100% mulberry silk", size: "55 × 55 cm"
      },
      "bud-vase": {
        body: "A small porcelain vase glazed in warm ivory with a blush foot. Wide enough for three stems, small enough for a bedside table.",
        material: "Glazed porcelain", size: "11 cm tall"
      },
      "card-set": {
        body: "Eight cream cards, letterpressed with a single blind-debossed heart, with blush envelopes. Blank inside, because you will say it better.",
        material: "Cotton paper", size: "8 cards, A6"
      },
      "pearl-drops": {
        body: "A single freshwater pearl on a fine gold-plated hook. The pair to keep for weddings, and for the days that need one.",
        material: "Freshwater pearl, 18k gold-plated brass", size: "Drop 2.5 cm"
      },
      "candle-duo": {
        body: "Two candles in frosted glass, fig and rose, boxed together in blush paper. One for the living room, one for the bath.",
        material: "Soy wax, frosted glass", size: "2 × 160g"
      }
    }
  }
};
