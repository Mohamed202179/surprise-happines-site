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
    { label:"Under 1,000", href:"collection.html?c=under-1000" }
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
        { label:"Birthday", note:"24 gifts", href:"collection.html?c=gifts&occ=birthday", img:"cat-gifts" },
        { label:"Wedding", note:"18 gifts", href:"collection.html?c=gifts&occ=wedding", img:"cat-sets" },
        { label:"Thank you", note:"12 gifts", href:"collection.html?c=gifts&occ=thanks", img:"cat-keepsakes" },
        { label:"New baby", note:"9 gifts", href:"collection.html?c=gifts&occ=baby", img:"cat-new" },
        { label:"New home", note:"15 gifts", href:"collection.html?c=gifts&occ=home", img:"cat-candles" }
      ]
    },
    price: {
      eyebrow: "No guesswork",
      title: "Gifts by price",
      items: [
        { label:"Under 500 EGP", note:"31 gifts", href:"collection.html?c=under-1000" },
        { label:"Under 1,000 EGP", note:"44 gifts", href:"collection.html?c=under-1000" }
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
      { label:"Under 1,000", href:"collection.html?c=under-1000" } ]},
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
  en.footer.contactNote = "Placeholder address — replace in assets/js/copy.js.";
})();
