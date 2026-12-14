/* ==========================================================================
   العربية — written for the shop, not translated from the English.
   Egyptian Arabic for the warm, spoken lines; clear MSA where money and
   delivery promises are made. Numerals are Arabic-Indic, as read in Egypt.
   ========================================================================== */
window.SH_COPY.ar = {
  dir: "rtl",
  lang: "ar",

  brand: { wordmark:"surprise_happines", tagline:"هدايا توصل وهي محبوبة", markAlt:"علامة surprise_happines" },

  meta: {
    title:"surprise_happines — هدايا توصل وهي مغلّفة ومكتوب عليها",
    desc:"هدايا ومجوهرات وشمع، مربوطة بالشريطة، وبكارت مكتوب بإيدينا. توصيل نفس اليوم في القاهرة والجيزة، والدفع عند الاستلام في كل مصر."
  },

  langSwitch: { on:"عربي", other:"EN", otherHref:"?lang=en", label:"اللغة" },

  a11y: {
    skip:"تخطَّ إلى المحتوى", openMenu:"افتح القائمة", closeMenu:"اقفل القائمة", close:"إغلاق",
    previous:"السابق", next:"التالي", slide:"شريحة", back:"رجوع", home:"الرئيسية"
  },

  contact: {
    whatsapp: "201000000000",
    waText: "أهلاً، محتاج مساعدة أختار هدية.",
    whatsappLabel: "اطلب على واتساب",
    whatsappNote: "بنرد في خلال ساعة، من ١٠ الصبح لـ ٩ بالليل."
  },

  card: { quick:"أضف بسرعة", colours:"ألوان", included:"بالكارت", new:"جديد", best:"الأكثر طلباً" },

  announcement: [
    "توصيل في نفس اليوم بالقاهرة والجيزة",
    "الدفع عند الاستلام في كل مصر",
    "كارت مكتوب بإيدينا مع كل هدية"
  ],

  header: {
    stores:"الفروع", account:"حسابي", wishlist:"المفضلة", bag:"السلة", search:"بحث", menu:"القائمة",
    whatsapp:"واتساب", language:"اللغة",
    searchPlaceholder:"دوّر على هدية، مجوهرات، شمع",
    searchRecent:"آخر بحث",
    searchSuggestions:"الأكثر طلباً",
    searchSuggestionsList:[ "هدايا تحت ١٠٠٠ جنيه", "كوارتز وردي", "هدايا فرح", "شمع معطّر" ],
    searchSubmit:"بحث",
    searchClear:"مسح",
    country:"مصر",
    currency:"ج.م"
  },

  nav: [
    { label:"عيد ميلاد", href:"collection.html?c=gifts&occ=birthday" },
    { label:"فرح", href:"collection.html?c=gifts&occ=wedding" },
    { label:"شكر", href:"collection.html?c=gifts&occ=thanks" },
    { label:"مولود جديد", href:"collection.html?c=gifts&occ=baby" },
    { label:"بيت جديد", href:"collection.html?c=gifts&occ=home" },
    { label:"الأنواع", href:"collection.html?c=gifts", mega: {
        columns: [
          { title:"مجوهرات", links:[
            { label:"عقود", href:"collection.html?c=jewellery" },
            { label:"حلقان", href:"collection.html?c=jewellery" },
            { label:"أسورة وخواتم", href:"collection.html?c=jewellery" } ]},
          { title:"البيت", links:[
            { label:"شمع", href:"collection.html?c=home" },
            { label:"بورسلين", href:"collection.html?c=home" },
            { label:"صواني وأطباق", href:"collection.html?c=home" } ]},
          { title:"تذكارات", links:[
            { label:"علب هدايا", href:"collection.html?c=sets" },
            { label:"كروت وورق", href:"collection.html?c=sets" },
            { label:"حرير", href:"collection.html?c=jewellery" } ]}
        ],
        promo: { title:"الكارت هو الهدية", text:"مكتوب بإيدينا، مربوط بالشريطة، وببلاش.", cta:"شوف بتوصل إزاي", href:"index.html#card", img:"edit-1" }
      } },
    { label:"تحت ١٠٠٠", href:"collection.html?c=under-1000" }
  ],

  home: {
    hero: {
      eyebrow:"هدايا على حسب المناسبة",
      title:"هدية على قد اللحظة",
      sub:"عيد ميلاد، فرح، شكر، أو مولود جديد. اختار المناسبة، وإحنا نغلّف ونعلّق التاج ونكتب الكارت بإيدينا.",
      primary:"اختار المناسبة",
      secondary:"اطلب على واتساب",
      chips:[ "الدفع عند الاستلام", "توصيل نفس اليوم" ]
    },
    occ: {
      eyebrow:"ابدأ من اللحظة",
      title:"المناسبة إيه؟",
      sub:"المحل مرتب زي ما بنشتري فعلاً: بالمناسبة اللي بتشتري عشانها، مش بنوع الحاجة.",
      items:[
        { label:"عيد ميلاد", note:"٢٤ هدية", href:"collection.html?c=gifts&occ=birthday", img:"cat-gifts" },
        { label:"فرح", note:"١٨ هدية", href:"collection.html?c=gifts&occ=wedding", img:"cat-sets" },
        { label:"شكر", note:"١٢ هدية", href:"collection.html?c=gifts&occ=thanks", img:"cat-keepsakes" },
        { label:"مولود جديد", note:"٩ هدايا", href:"collection.html?c=gifts&occ=baby", img:"cat-new" },
        { label:"بيت جديد", note:"١٥ هدية", href:"collection.html?c=gifts&occ=home", img:"cat-candles" }
      ]
    },
    price: {
      eyebrow:"من غير لف ودوران",
      title:"هدايا على حسب السعر",
      items:[
        { label:"تحت ٥٠٠ جنيه", note:"٣١ هدية", href:"collection.html?c=under-1000" },
        { label:"تحت ١٠٠٠ جنيه", note:"٤٤ هدية", href:"collection.html?c=under-1000" }
      ]
    },
    railOne: { title:"هدايا بتوصل صح", link:"شوف الكل" },
    sig: {
      eyebrow:"بصمتنا",
      title:"كل هدية بتروح بكارت",
      body:"بتكتب رسالتك وقت الطلب، وإحنا بنكتبها بإيدينا، بنربط الكارت بالعلبة، وبنعلّق تاج القلب على الشريطة. من غير طباعة ومن غير أي زيادة.",
      points:[ "مكتوب بإيدينا", "مربوط بالشريطة", "ببلاش مع كل طلب" ],
      cta:"شوف بتوصل إزاي",
      tag:"هدية",
      sample:{ to:"إلى نور", msg:"كل سنة وانتي طيبة، وعقبال سنين حلوة.", from:"من عمر" }
    },
    local: {
      title:"بتوصلك إزاي",
      items:[
        { title:"الدفع عند الاستلام", text:"بتدفع للمندوب وقت ما العلبة تبقى في إيدك، في أي محافظة." },
        { title:"نفس اليوم في القاهرة والجيزة", text:"اطلب قبل الساعة ٢، وتوصلك نفس اليوم بالليل." },
        { title:"الطلب على واتساب", text:"ابعتلنا المناسبة وميزانيتك، ونرد عليك بتلات اختيارات." }
      ],
      whatsapp:"اطلب على واتساب"
    },
    railTwo: { title:"اللي بيخلص الأول", link:"شوف الكل" }
  },

  footer: {
    columns:[
      { title:"بالمناسبة", links:[
        { label:"عيد ميلاد", href:"collection.html?c=gifts&occ=birthday" },
        { label:"فرح", href:"collection.html?c=gifts&occ=wedding" },
        { label:"شكر", href:"collection.html?c=gifts&occ=thanks" },
        { label:"مولود جديد", href:"collection.html?c=gifts&occ=baby" },
        { label:"بيت جديد", href:"collection.html?c=gifts&occ=home" } ]},
      { title:"بالنوع", links:[
        { label:"مجوهرات", href:"collection.html?c=jewellery" },
        { label:"البيت والشمع", href:"collection.html?c=home" },
        { label:"تذكارات", href:"collection.html?c=keepsakes" },
        { label:"أطقم هدايا", href:"collection.html?c=sets" },
        { label:"تحت ١٠٠٠", href:"collection.html?c=under-1000" } ]},
      { title:"مساعدة", links:[
        { label:"التوصيل والاسترجاع", href:"collection.html?c=keepsakes" },
        { label:"الدفع عند الاستلام", href:"collection.html?c=keepsakes" },
        { label:"العناية بالمنتج", href:"collection.html?c=home" },
        { label:"تتبّع طلبك", href:"collection.html?c=keepsakes" } ]},
      { title:"زورونا", links:[
        { label:"الاستوديو، الزمالك", href:"collection.html?c=keepsakes" },
        { label:"مواعيد العمل", href:"collection.html?c=keepsakes" },
        { label:"هدايا الشركات", href:"collection.html?c=gifts" } ]}
    ],
    contactTitle:"كلّمنا",
    contactEmail:"hello@your-domain.example",
    contactNote:"عنوان مؤقت — يتغيّر من assets/js/copy.js.",
    social:[ "إنستجرام", "تيك توك", "بينترست" ],
    legal:"© ٢٠٢٦ surprise_happines. جميع الحقوق محفوظة.",
    legalLinks:[ "الشروط", "الخصوصية", "الكوكيز" ],
    currencyNote:"الأسعار بالجنيه المصري، شاملة الضريبة."
  }
  ,

  product: { wishlist:"أضف للمفضلة", addToBag:"أضف للسلة", colour:"اللون", quantity:"الكمية" },

  products: {
    "petal-candle": { name:"شمعة بتلة", desc:"شمعة معطّرة، ورد وفاوانيا، ٢٢٠ جم" },
    "rose-pendant": { name:"دلاية كوارتز وردي", desc:"كوارتز وردي مطلي بالذهب، ٤٥ سم" },
    "heart-dish": { name:"طبق قلب", desc:"سيراميك مزجّج باليد، زهري" },
    "ribbon-box": { name:"علبة هدايا بشريطة", desc:"مغلّفة، شريطة ساتان، صغيرة" },
    "hammered-hoops": { name:"حلق مطروق", desc:"مطلي بالذهب، ١٨ مم" },
    "marble-tray": { name:"صينية رخام", desc:"حافة نحاس، رخام زهري" },
    "everyday-set": { name:"طقم كل يوم", desc:"شمعة وطبق وكارت" },
    "silk-scarf": { name:"إيشارب حرير", desc:"حرير طبيعي، زهري" },
    "bud-vase": { name:"فازة بورسلين", desc:"بورسلين مزجّج، عاجي" },
    "card-set": { name:"طقم كروت", desc:"٨ كروت، كريمي" },
    "pearl-drops": { name:"حلق لؤلؤ", desc:"لؤلؤ طبيعي مطلي بالذهب" },
    "candle-duo": { name:"شمعتين مغلّفين", desc:"شمعتين، تين وورد" }
  },

  bag: {
    title:"السلة", empty:"السلة فاضية.", emptyCta:"شوف الهدايا", subtotal:"الإجمالي",
    shipping:"التوصيل مجاني", checkout:"إتمام الطلب", remove:"شيل",
    note:"مغلّفة بالشريطة، وبكارت مكتوب بإيدينا."
  },

  newsletter: {
    title:"اشترك وخد ١٠٪ على أول طلب",
    body:"أول ما ينزل جديد، وأفكار هدايا، وعروض من وقت للتاني. مش أكتر من مرتين في الشهر.",
    placeholder:"الإيميل", submit:"اشترك",
    legal:"بالاشتراك أنت موافق على الشروط. تقدر تلغي في أي وقت.",
    barText:"١٠٪ على أول طلب، وأول ما ينزل جديد.",
    barCta:"اشترك",
    thanks:"شكراً. الكود في الإيميل."
  }
};
