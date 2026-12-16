/* ==========================================================================
   Where the newsletter signup actually goes.
   Both values are public: the key is a Supabase publishable key, and the
   table it points at accepts inserts from the site and nothing else.
   ========================================================================== */
window.SH_CONFIG = {
  /* ---- the shop's social links ----
     One line per network, in the order they appear in the footer.
     Add a line to add a network; delete a line to remove it everywhere.
     url stays empty until the real handle is known: the label still shows,
     but it is not a working link. */
  social: [
    { key: "instagram", url: "https://www.instagram.com/surprise_happines" },
    { key: "tiktok", url: "https://www.tiktok.com/@surprise_happines" },
    { key: "facebook", url: "https://www.facebook.com/surprse.happines/" }
  ],

  signupUrl: "https://knqtfsfwxfgbhseffwxo.supabase.co/rest/v1/newsletter_signups",
  signupKey: "sb_publishable_rFawM-2xYBz-mD_b1Lmocg_Ir4jk1Mk",

  /* ---- the order flow ----
     whatsapp: the shop's number, digits only, country code first (20 = Egypt).
               One edit here and every order message goes to the right place.
     contact:  the number customers call, and the one they transfer to on
               InstaPay or Vodafone Cash. Digits only.
     payments: the payment methods the cart offers, in order. The first one is
               selected by default. transfer:true means the order message also
               carries the transfer number and asks for the screenshot.
     delivery: governorate key -> fee in EGP, e.g. { "cairo": 50, "giza": 50 }.
               Left empty on purpose: until the fees are set the cart says
               "التوصيل بيتحدد حسب المحافظة" and never invents a number. */
  order: {
    whatsapp: "201000534221",
    contact: "01002843349",
    payments: [
      { key: "cod", transfer: false },
      { key: "instapay", transfer: true },
      { key: "vodafone", transfer: true }
    ],
    delivery: {}
  }
};
