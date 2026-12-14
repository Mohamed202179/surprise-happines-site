/* ==========================================================================
   v2 — structure rebuilt around how the shop is actually shopped.
   Occasions lead the navigation and the homepage; price is a browsing path;
   the handwritten card and the heart tag are the signature; cash on delivery,
   same-day Cairo/Giza and WhatsApp ordering are first-class.
   This file overrides and extends copy.js. Arabic lives in copy-ar.js.
   ========================================================================== */
(function(){
  const S = window.SH_COPY;
  const en = S.en;

  en.langSwitch = { on:"EN", other:"عربي", otherHref:"?lang=ar", label:"Language" };
  en.contact = {
    whatsapp: "201000000000",
    waText: "Hello, I'd like help choosing a gift.",
    whatsappLabel: "Order on WhatsApp",
    whatsappNote: "We answer within the hour, 10am to 9pm."
  };
  en.meta = {
    title:"surprise_happines — gifts that arrive already loved",
    desc:"Gifts, jewellery and candles, wrapped in ribbon and tagged by hand. Delivered across Egypt."
  };
  en.card = { quick:"Quick shop", colours:"colours", included:"Card included", new:"New in", best:"Bestseller" };
  en.colours = { Blush:"Blush", Ivory:"Ivory", Gold:"Gold", Rose:"Rose" };
  en.intro = { pull:"Pull the ribbon", nudge:"Or just tap anywhere" };
  en.header.whatsapp = "WhatsApp";
  en.header.language = "Language";

  en.announcement = [
    "Same-day delivery in Cairo & Giza",
    "Cash on delivery, everywhere in Egypt",
    "A handwritten card with every gift"
  ];

  en.nav = [
    { label:"Birthday", href:"collection.html?c=gifts&occ=birthday" },
    { label:"Wedding", href:"collection.html?c=gifts&occ=wedding" },
    { label:"Thank you", href:"collection.html?c=gifts&occ=thanks" },
    { label:"New baby", href:"collection.html?c=gifts&occ=baby" },
    { label:"New home", href:"collection.html?c=gifts&occ=home" },
    { label:"By type", href:"collection.html?c=gifts", mega: {
        columns: [
          { title:"Jewellery", links:[
            { label:"Necklaces", href:"collection.html?c=jewellery" },
            { label:"Earrings", href:"collection.html?c=jewellery" },
            { label:"Bracelets & rings", href:"collection.html?c=jewellery" } ]},
          { title:"Home", links:[
            { label:"Candles", href:"collection.html?c=home" },
            { label:"Porcelain", href:"collection.html?c=home" },
            { label:"Trays & dishes", href:"collection.html?c=home" } ]},
          { title:"Keepsakes", links:[
            { label:"Gift boxes", href:"collection.html?c=sets" },
            { label:"Cards & paper", href:"collection.html?c=sets" },
            { label:"Silk", href:"collection.html?c=jewellery" } ]}
        ],
        promo: { title:"The card is the gift", text:"Handwritten, tied to the ribbon, free.", cta:"See how it arrives", href:"index.html#card", img:"edit-1" }
      } },
    { label:"Under 1,000", href:"collection.html?price=under-1000" }
  ];

  en.home = {
    hero: {
      eyebrow: "Gifts, by occasion",
      title: "Find the gift for the moment",
      sub: "Birthday, wedding, thank you or a new baby. Pick the occasion, and we wrap it, tag it and write your card by hand.",
      primary: "Shop by occasion",
      secondary: "Order on WhatsApp",
      chips: [ "Cash on delivery", "Same-day in Cairo & Giza" ]
    },
    occ: {
      eyebrow: "Start with the moment",
      title: "What is the occasion?",
      sub: "The shop is sorted the way people actually buy: by the moment you are shopping for, not by material.",
      items: [
        { label:"Birthday", key:"birthday", img:"cat-gifts" },
        { label:"Wedding", key:"wedding", img:"cat-sets" },
        { label:"Thank you", key:"thanks", img:"cat-keepsakes" },
        { label:"New baby", key:"baby", img:"cat-new" },
        { label:"New home", key:"home", img:"cat-candles" }
      ]
    },
    price: {
      eyebrow: "No guesswork",
      title: "Gifts by price",
      items: [
        { label:"Under 500 EGP", key:"under-500" },
        { label:"Under 1,000 EGP", key:"under-1000" }
      ]
    },
    railOne: { title:"Gifts that land well", link:"Shop all" },
    sig: {
      eyebrow: "Our signature",
      title: "Every gift leaves with a card",
      body: "Write the message when you order and we write it by hand, tie the card to the box and hang the heart tag on the ribbon. No printing, no extra charge.",
      points: [ "Written by hand", "Tied to the ribbon", "Free with every order" ],
      cta: "See what arrives",
      tag: "A gift",
      sample: { to:"To Nour", msg:"Happy birthday. I hope this year is gentle with you.", from:"From Omar" }
    },
    local: {
      title: "How it reaches you",
      items: [
        { title:"Cash on delivery", text:"Pay the courier when the box is in your hands, anywhere in Egypt." },
        { title:"Same-day in Cairo & Giza", text:"Ordered before 2pm, it goes out the same evening." },
        { title:"Ordering on WhatsApp", text:"Send the occasion and your budget, and we send back three options." }
      ],
      whatsapp: "Order on WhatsApp"
    },
    railTwo: { title:"The ones that go first", link:"Shop all" }
  };

  en.footer.columns = [
    { title:"By occasion", links:[
      { label:"Birthday", href:"collection.html?c=gifts&occ=birthday" },
      { label:"Wedding", href:"collection.html?c=gifts&occ=wedding" },
      { label:"Thank you", href:"collection.html?c=gifts&occ=thanks" },
      { label:"New baby", href:"collection.html?c=gifts&occ=baby" },
      { label:"New home", href:"collection.html?c=gifts&occ=home" } ]},
    { title:"By type", links:[
      { label:"Jewellery", href:"collection.html?c=jewellery" },
      { label:"Home & candles", href:"collection.html?c=home" },
      { label:"Keepsakes", href:"collection.html?c=keepsakes" },
      { label:"Gift sets", href:"collection.html?c=sets" },
      { label:"Under 1,000", href:"collection.html?price=under-1000" } ]},
    { title:"Help", links:[
      { label:"Delivery & returns", href:"collection.html?c=keepsakes" },
      { label:"Cash on delivery", href:"collection.html?c=keepsakes" },
      { label:"Care guide", href:"collection.html?c=home" },
      { label:"Track your order", href:"collection.html?c=keepsakes" } ]},
    { title:"Visit", links:[
      { label:"The studio, Zamalek", href:"collection.html?c=keepsakes" },
      { label:"Opening hours", href:"collection.html?c=keepsakes" },
      { label:"Corporate gifting", href:"collection.html?c=gifts" } ]}
  ];
  en.footer.contactNote = "We answer within a working day.";

  /* ---- page titles and descriptions, per page ---- */
  en.meta = {
    home:{ title:"surprise_happines — gifts that arrive already loved",
      desc:"Gifts, jewellery and candles, wrapped in ribbon and tagged by hand. Same-day in Cairo and Giza, cash on delivery everywhere in Egypt." },
    collection:{ title:"Gifts by occasion — surprise_happines",
      desc:"Shop by the occasion you are buying for, then by price. Every gift leaves wrapped in ribbon with a hand-written card." },
    product:{ title:"surprise_happines",
      desc:"Wrapped in ribbon, tagged by hand, with your card written in ink. Cash on delivery, same-day in Cairo and Giza." },
    search:{ title:"Search — surprise_happines",
      desc:"Search by name, by occasion or by gift idea." }
  };

  /* ---- collection: the occasion leads, price is the second path, both in the URL ---- */
  en.collection.titles = { gifts:"Gifts", jewellery:"Jewellery", home:"Home & candles", keepsakes:"Keepsakes", sets:"Gift sets", new:"New in", "under-1000":"Under 1,000 EGP" };
  en.collection.occHeading = { birthday:"Birthday gifts", wedding:"Wedding gifts", thanks:"Thank-you gifts", baby:"New baby gifts", home:"New home gifts" };
  en.collection.occCopy = {
    birthday:"Something that feels like the day, not like a duty. Pick the price, we wrap it and write the card.",
    wedding:"For the couple, or for the table. Porcelain, pearl and ribbon, ready to be handed over.",
    thanks:"A short, proper thank you. Wrapped, tagged and written by hand so it lands the way you meant it.",
    baby:"Small, soft and safe to keep. Nothing sharp, nothing that needs explaining.",
    home:"For a first flat, a new kitchen, a door that just got its key. Warm things that get used."
  };
  en.collection.priceHeading = { "under-500":"Under 500 EGP", "under-1000":"Under 1,000 EGP", "over-1000":"Above 1,000 EGP" };
  en.collection.priceCopy = {
    "under-500":"The small ones that still arrive properly wrapped. Cards, boxes and little dishes.",
    "under-1000":"Under a thousand, wrapped like it cost more.",
    "over-1000":"The pieces for the big occasions, and the people you spend on."
  };
  en.collection.allOccasions = "All occasions";
  en.collection.allPrices = "All prices";
  en.collection.allTypes = "All types";
  en.collection.filterOccasion = "Occasion";
  en.collection.filterPrice = "Price";
  en.collection.filterType = "Type";
  en.collection.clear = "Clear filters";
  en.collection.resultsOne = "gift";
  en.collection.resultsMany = "gifts";
  en.collection.emptyTitle = "Nothing in that combination";
  en.collection.emptyBody = "We do not have a piece that fits both filters. Drop one and try again.";
  en.collection.emptyCta = "Show all gifts";

  /* ---- product: the card is a step, not a promise ---- */
  en.product.cardEyebrow = "Included, not an extra";
  en.product.cardTitle = "The card";
  en.product.cardNote = "You write it here. We write it in ink, tie it to the ribbon and hang the heart tag on the bow. Free with every gift.";
  en.product.cardPaper = "Paper";
  en.product.cardPapers = ["Blush", "Ivory", "Black"];
  en.product.cardTo = "To";
  en.product.cardToPlaceholder = "Their name";
  en.product.cardMsg = "Your message";
  en.product.cardMsgPlaceholder = "One or two lines. Keep it short, we write it by hand.";
  en.product.cardFrom = "From";
  en.product.cardFromPlaceholder = "Your name";
  en.product.cardPreview = "What they open";
  en.product.cardEmpty = "Your message appears here as you type.";
  en.product.cardDefault = "Happy birthday. I hope this year is gentle with you.";
  en.product.codTitle = "Cash on delivery";
  en.product.codNote = "Pay the courier when the box is in your hands, anywhere in Egypt.";
  en.product.sameDayTitle = "Same-day in Cairo & Giza";
  en.product.sameDayNote = "Ordered before 2pm, it goes out the same evening.";
  en.product.orderWa = "Order this on WhatsApp";
  en.product.waMsg = "Hello, I would like the {name} ({price}), with a handwritten card.";
  en.product.added = "Added to your bag";
  en.product.deliveryTitle = "Delivery";
  en.product.deliveryNote = "2 to 3 days outside Cairo and Giza";

  /* ---- search: by name, by occasion, by idea ---- */
  en.search.byOccasion = "Start from the occasion";
  en.search.byIdea = "Or from a gift idea";
  en.search.ideas = ["Under 500 EGP", "Under 1,000 EGP", "A gift for a wedding", "Something for a new home", "A candle"];
  en.search.hint = "Search by name, by occasion or by idea. Try wedding, candle or under 500.";
  en.search.clear = "Clear search";
  en.search.foundOne = "gift found";
  en.search.foundMany = "gifts found";
  en.bag.cardLine = "Card:";

})();
