/* ==========================================================================
   v2 — structure rebuilt around how the shop is actually shopped.
   Occasions lead the navigation and the homepage; price is a browsing path;
   the handwritten card and the heart tag are the signature; cash on delivery,
   shipping to all governorates and WhatsApp ordering are first-class.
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
  en.intro = { pull:"Pull the ribbon", skip:"Skip" };
  en.header.whatsapp = "WhatsApp";
  en.header.language = "Language";

  en.announcement = [
    SHIP_EN,
    "Cash on delivery, everywhere in Egypt",
    "A handwritten card with every gift"
  ];

  en.nav = [
    { label:"Birthday", href:"collection.html?occ=birthday" },
    { label:"Wedding", href:"collection.html?occ=wedding" },
    { label:"Thank you", href:"collection.html?occ=thanks" },
    { label:"New baby", href:"collection.html?occ=baby" },
    { label:"New home", href:"collection.html?occ=home" },
    { label:"By type", href:"collection.html", mega: {
        columns: [
          { title:"Sections", links:[
            { label:"Gifts", href:"collection.html?c=gifts" },
            { label:"Bags", href:"collection.html?c=bags" },
            { label:"Accessories", href:"collection.html?c=accessories" },
            { label:"Perfumes", href:"collection.html?c=perfumes" },
            { label:"Flowers", href:"collection.html?c=flowers" },
            { label:"Mugs", href:"collection.html?c=mugs" },
            { label:"Boxes", href:"collection.html?c=boxes" } ]}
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
      chips: [ "Cash on delivery", SHIP_EN ]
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
        { title:SHIP_EN, text:SHIPNOTE_EN },
        { title:"Ordering on WhatsApp", text:"Send the occasion and your budget, and we send back three options." }
      ],
      whatsapp: "Order on WhatsApp"
    },
    railTwo: { title:"The ones that go first", link:"Shop all" }
  };

  en.footer.columns = [
    { title:"By occasion", links:[
      { label:"Birthday", href:"collection.html?occ=birthday" },
      { label:"Wedding", href:"collection.html?occ=wedding" },
      { label:"Thank you", href:"collection.html?occ=thanks" },
      { label:"New baby", href:"collection.html?occ=baby" },
      { label:"New home", href:"collection.html?occ=home" } ]},
    { title:"By type", links:[
      { label:"Gifts", href:"collection.html?c=gifts" },
      { label:"Bags", href:"collection.html?c=bags" },
      { label:"Accessories", href:"collection.html?c=accessories" },
      { label:"Perfumes", href:"collection.html?c=perfumes" },
      { label:"Flowers", href:"collection.html?c=flowers" },
      { label:"Mugs", href:"collection.html?c=mugs" },
      { label:"Boxes", href:"collection.html?c=boxes" },
      { label:"Under 1,000", href:"collection.html?price=under-1000" } ]},
    { title:"Help", links:[
      { label:"Delivery & returns", href:"help.html" },
      { label:"Cash on delivery", href:"help.html" },
      { label:"Care guide", href:"help.html" },
      { label:"Track your order", href:"account.html" } ]},
    { title:"Visit", links:[
      { label:"Branches", href:"branches.html" },
      { label:"Opening hours", href:"branches.html" },
      { label:"Corporate gifting", href:"collection.html?c=gifts" } ]}
  ];
  en.footer.contactNote = "We answer within a working day.";

  /* ---- page titles and descriptions, per page ---- */
  en.meta = {
    home:{ title:"surprise_happines — gifts that arrive already loved",
      desc:"Gifts, jewellery and candles, wrapped in ribbon and tagged by hand. " + SHIP_EN + ", cash on delivery everywhere in Egypt." },
    collection:{ title:"Gifts by occasion — surprise_happines",
      desc:"Shop by the occasion you are buying for, then by price. Every gift leaves wrapped in ribbon with a hand-written card." },
    product:{ title:"surprise_happines",
      desc:"Wrapped in ribbon, tagged by hand, with your card written in ink. Cash on delivery, " + SHIP_EN.toLowerCase() + "." },
    branches:{
      title:"Branches", eyebrow:"Come and see", lead:"A gift and accessories shop. Shipping to every governorate in Egypt, from Damietta.",
      city:"Damietta, Egypt",
      addressLabel:"Address", addressValue:"",
      hoursLabel:"Opening hours", hoursValue:"",
      pending:"We confirm it on WhatsApp",
      call:"Call us", whatsapp:"Message us on WhatsApp", back:"See the gifts"
    },
    wishlist:{ title:"Wishlist — surprise_happines", desc:"The pieces you saved in this browser." },
    account:{ title:"My details — surprise_happines", desc:"Your delivery details and orders, kept in this browser only." },
    terms:{ title:"Terms — surprise_happines", desc:"Terms and conditions." },
    privacy:{ title:"Privacy — surprise_happines", desc:"What we keep, and where." },
    cookies:{ title:"Cookies — surprise_happines", desc:"What is stored in your browser, and how to clear it." },
    help:{ title:"Help — surprise_happines", desc:"Payment, shipping to every governorate, and returns within 14 days." },
    cart:{ title:"Bag — surprise_happines",
      desc:"Your bag, with the whole order in one WhatsApp message. Cash on delivery, InstaPay or Vodafone Cash." },
    search:{ title:"Search — surprise_happines",
      desc:"Search by name, by occasion or by gift idea." }
  };

  /* ---- collection: the occasion leads, price is the second path, both in the URL ---- */
  en.collection.titles = { gifts:"Gifts", bags:"Bags", accessories:"Accessories", perfumes:"Perfumes", flowers:"Flowers", mugs:"Mugs", boxes:"Boxes", "under-1000":"Under 1,000 EGP" };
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
  en.collection.emptyCatTitle = "Coming soon";
  en.collection.emptyCatBody = "We are still filling this section. Need something from it now? Message us on WhatsApp and we will sort it.";
  en.collection.filterOccasion = "Occasion";
  en.collection.filterPrice = "Price";
  en.collection.filterType = "Type";
  en.collection.clear = "Clear filters";
  en.collection.clearOne = "Clear";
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
  en.product.shipTitle = SHIP_EN;
  en.product.shipNote = SHIPNOTE_EN;
  en.product.orderWa = "Order this on WhatsApp";
  en.product.waMsg = "Hello, I would like the {name} ({price}), with a handwritten card.";
  en.product.added = "Added to your bag";
  en.product.deliveryTitle = "Delivery";
  en.product.deliveryNote = SHIP_EN;

  en.pages = {
    branches:{
      title:"Branches", eyebrow:"Come and see", lead:"A gift and accessories shop. Shipping to every governorate in Egypt, from Damietta.",
      city:"Damietta, Egypt",
      addressLabel:"Address", addressNote:"The full address is on its way — message us on WhatsApp and we will send it and agree the handover.",
      hoursLabel:"Opening hours", hoursNote:"Hours are being confirmed — message us on WhatsApp before you come and we will meet you.",
      call:"Call us", whatsapp:"Message us on WhatsApp", back:"See the gifts"
    },
    wishlist:{
      title:"Wishlist", eyebrow:"Kept for you", lead:"The pieces you saved in this browser. They live on this device, not on an account.",
      empty:"Nothing saved yet.", emptyCta:"See the gifts",
      remove:"Remove", add:"Add to bag", added:"Added to your bag"
    },
    account:{
      title:"My details", eyebrow:"On this device", lead:"We keep your details in this browser only, so you do not type them every time. No account, no password.",
      formTitle:"Delivery details", save:"Save details", saved:"Saved.",
      ordersTitle:"Your orders from this browser", noOrders:"No saved orders yet. Your first order will appear here.",
      reorder:"Order again", total:"Total", payment:"Payment method", clear:"Clear all orders", cleared:"Cleared."
    },
    help:{
      title:"Help", eyebrow:"Delivery, payment and returns", lead:"Everything we say about delivery, payment and returns, in one place.",
      payTitle:"Payment", payBody:"Cash on delivery, InstaPay, or Vodafone Cash to {n}. There is no online payment on the site.",
      shipTitle:"Shipping", shipBody:"We ship to every governorate in Egypt. The delivery fee is set by governorate, and we confirm it with you on WhatsApp before the order goes out.",
      backTitle:"Returns", backBody:"Returns and exchanges within 14 days, unworn and in its box. Opened candles and personalised pieces cannot be returned.",
      careTitle:"Care", careBody:"Keep jewellery away from perfume, chlorine and water. Wipe porcelain by hand. Trim the wick 5 mm before each light, and never leave a candle burning alone.",
      orderCta:"Order on WhatsApp", cartCta:"Go to the bag"
    }
  };

  en.policy = {
    terms:{ title:"Terms", eyebrow:"Terms and conditions", lead:"The terms we trade on.", empty:"The details will be written here.",
      sections:[ {h:"Orders", body:""}, {h:"Payment", body:""}, {h:"Delivery", body:""}, {h:"Returns and exchanges", body:""} ] },
    privacy:{ title:"Privacy", eyebrow:"Your privacy", lead:"What we keep, and where.", empty:"The details will be written here.",
      sections:[ {h:"The data we keep", body:""}, {h:"Orders and WhatsApp", body:""}, {h:"Sharing data", body:""} ] },
    cookies:{ title:"Cookies", eyebrow:"Cookies", lead:"What is stored in your browser, and how to clear it.", empty:"The details will be written here.",
      sections:[ {h:"What we store in your browser", body:""}, {h:"How to clear it", body:""} ] }
  };

  /* ---- search: by name, by occasion, by idea ---- */
  en.search.byOccasion = "Start from the occasion";
  en.search.byIdea = "Or from a gift idea";
  en.search.ideas = ["Under 500 EGP", "Under 1,000 EGP", "A gift for a wedding", "Something for a new home", "A candle"];
  en.search.hint = "Search by name, by occasion or by idea. Try wedding, candle or under 500.";
  en.search.clear = "Clear search";
  en.search.foundOne = "gift found";
  en.search.foundMany = "gifts found";
  en.bag.cardLine = "Card:";

  en.order = {
    title:"Bag", empty:"Your bag is empty.", emptyCta:"See the gifts",
    itemsHead:"In your bag", qty:"Qty", remove:"Remove", lineTotal:"Total",
    subtotal:"Subtotal", delivery:"Delivery", deliveryTbd:"Delivery is set by governorate",
    total:"Total", cod:"Cash on delivery, InstaPay or Vodafone Cash — no online payment",
    payTitle:"Payment method",
    payLabels:{ cod:"Cash on delivery", instapay:"InstaPay", vodafone:"Vodafone Cash" },
    payHintCod:"You pay the courier when the order arrives.",
    payHintTransfer:"Transfer to {n} and send the screenshot on the order WhatsApp so we can confirm the order.",
    formTitle:"Delivery details", formNote:"Add your details and we will confirm the order on WhatsApp.",
    name:"Name", namePh:"Full name", phone:"Mobile", phonePh:"01xxxxxxxxx",
    gov:"Governorate", govPh:"Choose your governorate",
    address:"Address", addressPh:"Street, building, floor, and a landmark",
    giftNote:"Gift card (optional)", giftNotePh:"What should we write on the card",
    note:"Notes (optional)", notePh:"Anything we should know",
    confirm:"Confirm the order on WhatsApp",
    previewTitle:"The message we will send", previewHint:"This opens in WhatsApp with your whole order.",
    errName:"Please add your name",
    errPhone:"Add a valid Egyptian mobile — 11 digits starting 010, 011, 012 or 015",
    errGov:"Choose your governorate", errAddress:"Add the full address",
    msgTitle:"New order from the website", msgItems:"Order", msgCustomer:"Details",
    msgTotal:"Total", msgCod:"Cash on delivery.",
    msgPay:"Payment method", msgPayTo:"Transfer to",
    msgPayShot:"Send the transfer screenshot in this same chat so we can confirm the order."
  };






  en.products["test-piece"] = { name:"Petal candle — test", desc:"Temporary product for testing the order flow" };

})();
