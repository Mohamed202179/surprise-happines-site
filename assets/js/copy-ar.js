/* ==========================================================================
   العربية — written for the shop, not translated from the English.
   Egyptian Arabic for the warm, spoken lines; clear MSA where money and
   delivery promises are made. Numerals are Arabic-Indic, as read in Egypt.
   ========================================================================== */
/* الشحن: مكان واحد للجملة. غيّرها هنا وبتتغير في كل الموقع. */
const SHIP_AR = "شحن لجميع المحافظات";
const SHIPNOTE_AR = "كل محافظات مصر، من أسوان للإسكندرية.";

window.SH_COPY.ar = {
  dir: "rtl",
  lang: "ar",

  brand: { wordmark:"surprise_happines", tagline:"هدايا توصل وهي محبوبة", markAlt:"علامة surprise_happines" },

  meta: {
    title:"surprise_happines — هدايا توصل وهي مغلّفة ومكتوب عليها",
    desc:"هدايا ومجوهرات وشمع، مربوطة بالشريطة، وبكارت مكتوب بإيدينا. " + SHIP_AR + "، والدفع عند الاستلام في كل مصر."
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
  colours: { Blush:"بمبي", Ivory:"عاجي", Gold:"ذهبي", Rose:"وردي" },
  intro: { pull:"اسحب الشريطة", skip:"تخطي" },

  announcement: [
    SHIP_AR,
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
    { label:"عيد ميلاد", href:"collection.html?occ=birthday" },
    { label:"فرح", href:"collection.html?occ=wedding" },
    { label:"شكر", href:"collection.html?occ=thanks" },
    { label:"مولود جديد", href:"collection.html?occ=baby" },
    { label:"بيت جديد", href:"collection.html?occ=home" },
    { label:"الأنواع", href:"collection.html", mega: {
        columns: [
          { title:"الأقسام", links:[
            { label:"هدايا", href:"collection.html?c=gifts" },
            { label:"شنط", href:"collection.html?c=bags" },
            { label:"أكسسوارات", href:"collection.html?c=accessories" },
            { label:"عطور", href:"collection.html?c=perfumes" },
            { label:"ورد", href:"collection.html?c=flowers" },
            { label:"مجات", href:"collection.html?c=mugs" },
            { label:"علب", href:"collection.html?c=boxes" } ]}
        ],
        promo: { title:"الكارت هو الهدية", text:"مكتوب بإيدينا، مربوط بالشريطة، وببلاش.", cta:"شوف بتوصل إزاي", href:"index.html#card", img:"edit-1" }
      } },
    { label:"تحت ١٠٠٠", href:"collection.html?price=under-1000" }
  ],

  home: {
    hero: {
      eyebrow:"هدايا على حسب المناسبة",
      title:"هدية على قد اللحظة",
      sub:"عيد ميلاد، فرح، شكر، أو مولود جديد. اختار المناسبة، وإحنا نغلّف ونعلّق التاج ونكتب الكارت بإيدينا.",
      primary:"اختار المناسبة",
      secondary:"اطلب على واتساب",
      chips:[ "الدفع عند الاستلام", SHIP_AR ]
    },
    occ: {
      eyebrow:"ابدأ من اللحظة",
      title:"المناسبة إيه؟",
      sub:"المحل مرتب زي ما بنشتري فعلاً: بالمناسبة اللي بتشتري عشانها، مش بنوع الحاجة.",
      items:[
        { label:"عيد ميلاد", key:"birthday", img:"cat-gifts" },
        { label:"فرح", key:"wedding", img:"cat-sets" },
        { label:"شكر", key:"thanks", img:"cat-keepsakes" },
        { label:"مولود جديد", key:"baby", img:"cat-new" },
        { label:"بيت جديد", key:"home", img:"cat-candles" }
      ]
    },
    price: {
      eyebrow:"من غير لف ودوران",
      title:"هدايا على حسب السعر",
      items:[
        { label:"تحت ٥٠٠ جنيه", key:"under-500" },
        { label:"تحت ١٠٠٠ جنيه", key:"under-1000" }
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
        { title:SHIP_AR, text:SHIPNOTE_AR },
        { title:"الطلب على واتساب", text:"ابعتلنا المناسبة وميزانيتك، ونرد عليك بتلات اختيارات." }
      ],
      whatsapp:"اطلب على واتساب"
    },
    railTwo: { title:"اللي بيخلص الأول", link:"شوف الكل" }
  },

  footer: {
    columns:[
      { title:"بالمناسبة", links:[
        { label:"عيد ميلاد", href:"collection.html?occ=birthday" },
        { label:"فرح", href:"collection.html?occ=wedding" },
        { label:"شكر", href:"collection.html?occ=thanks" },
        { label:"مولود جديد", href:"collection.html?occ=baby" },
        { label:"بيت جديد", href:"collection.html?occ=home" } ]},
      { title:"بالنوع", links:[
        { label:"هدايا", href:"collection.html?c=gifts" },
        { label:"شنط", href:"collection.html?c=bags" },
        { label:"أكسسوارات", href:"collection.html?c=accessories" },
        { label:"عطور", href:"collection.html?c=perfumes" },
        { label:"ورد", href:"collection.html?c=flowers" },
        { label:"مجات", href:"collection.html?c=mugs" },
        { label:"علب", href:"collection.html?c=boxes" },
        { label:"تحت ١٠٠٠", href:"collection.html?price=under-1000" } ]},
      { title:"مساعدة", links:[
        { label:"التوصيل والاسترجاع", href:"help.html" },
        { label:"الدفع عند الاستلام", href:"help.html" },
        { label:"العناية بالمنتج", href:"help.html" },
        { label:"تتبّع طلبك", href:"account.html" } ]},
      { title:"زورونا", links:[
        { label:"الفروع", href:"branches.html" },
        { label:"مواعيد العمل", href:"branches.html" },
        { label:"هدايا الشركات", href:"collection.html?c=gifts" } ]}
    ],
    contactTitle:"كلّمنا",
    contactEmail:"hello@your-domain.example",
    contactNote:"عنوان مؤقت — يتغيّر من assets/js/copy.js.",
    socialLabels:{ instagram:"إنستجرام", tiktok:"تيك توك", facebook:"فيسبوك" },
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
    shipping:SHIP_AR, checkout:"إتمام الطلب", remove:"شيل",
    note:"مغلّفة بالشريطة، وبكارت مكتوب بإيدينا."
  },

  newsletter: {
    title:"اشترك وخد ١٠٪ على أول طلب",
    body:"أول ما ينزل جديد، وأفكار هدايا، وعروض من وقت للتاني. مش أكتر من مرتين في الشهر.",
    placeholder:"الإيميل", submit:"اشترك",
    legal:"بالاشتراك أنت موافق على الشروط. تقدر تلغي في أي وقت.",
    thanks:"تم، إنت معانا في القايمة.",
    codeLabel:"كود الـ١٠٪",
    code:"SURPRISE10",
    codeNote:"قول الكود لما تطلب، وهنخصم ١٠٪ من أول أوردر.",
    sending:"ثانية واحدة...",
    error:"معرفناش نسجلك. جرّب تاني بعد شوية."
  }
};

/* ==========================================================================
   العربية — الصفحات الباقية: التصنيف، القطعة، البحث.
   ========================================================================== */
(function(){
  const ar = window.SH_COPY.ar;

  ar.meta = {
    home:{ title:"surprise_happines — هدايا توصل وهي مغلّفة ومكتوب عليها",
      desc:"هدايا ومجوهرات وشمع، مربوطة بالشريطة، وبكارت مكتوب بإيدينا. " + SHIP_AR + "، والدفع عند الاستلام في كل مصر." },
    collection:{ title:"هدايا على حسب المناسبة — surprise_happines",
      desc:"اختار المناسبة اللي بتشتري عشانها، وبعدين السعر. كل هدية بتطلع مغلّفة بالشريطة وبكارت مكتوب بإيدينا." },
    product:{ title:"surprise_happines",
      desc:"مغلّفة بالشريطة، ومعلّق عليها تاج، وبكارت مكتوب بالحبر. الدفع عند الاستلام، و" + SHIP_AR + "." },
    branches:{
      title:"الفروع", eyebrow:"زورونا", lead:"محل هدايا وأكسسوارات. الشحن لكل محافظات مصر من دمياط.",
      city:"دمياط، مصر",
      addressLabel:"العنوان", addressValue:"",
      hoursLabel:"مواعيد العمل", hoursValue:"",
      pending:"هنأكده على واتساب",
      call:"اتصل بينا", whatsapp:"كلّمنا على واتساب", back:"شوف الهدايا"
    },
    wishlist:{ title:"المفضلة — surprise_happines", desc:"القطع اللي حفظتها في المتصفح ده." },
    account:{ title:"بياناتي — surprise_happines", desc:"بيانات التوصيل وطلباتك، محفوظة في المتصفح ده بس." },
    terms:{ title:"الشروط — surprise_happines", desc:"الشروط والأحكام." },
    privacy:{ title:"الخصوصية — surprise_happines", desc:"إيه اللي بنحتفظ بيه وفين." },
    cookies:{ title:"الكوكيز — surprise_happines", desc:"إيه اللي بيتحفظ في المتصفح وإزاي تشيله." },
    help:{ title:"المساعدة — surprise_happines", desc:"الدفع، الشحن لجميع المحافظات، والاسترجاع خلال ١٤ يوم." },
    cart:{ title:"السلة — surprise_happines",
      desc:"سلة الطلب، وكل حاجة فيها بتتبعت في رسالة واتساب واحدة. الدفع عند الاستلام، إنستاباي، أو فودافون كاش." },
    search:{ title:"بحث — surprise_happines",
      desc:"دوّر بالاسم أو بالمناسبة أو بفكرة هدية." }
  };

  /* صفحات المساعدة: الفروع، المفضلة، بياناتي، المساعدة */
  ar.pages = {
    branches:{
      title:"الفروع", eyebrow:"زورونا", lead:"محل هدايا وأكسسوارات. الشحن لكل محافظات مصر من دمياط.",
      city:"دمياط، مصر",
      addressLabel:"العنوان", addressNote:"العنوان بالتفصيل جاي في الطريق — كلّمنا على واتساب ونديك العنوان ونتفق على التسليم.",
      hoursLabel:"مواعيد العمل", hoursNote:"المواعيد بتتأكد — ابعتلنا على واتساب قبل ما تيجي وإحنا نستقبلك.",
      call:"اتصل بينا", whatsapp:"كلّمنا على واتساب", back:"شوف الهدايا"
    },
    wishlist:{
      title:"المفضلة", eyebrow:"محفوظة عندك", lead:"القطع اللي حفظتها في المتصفح ده. محفوظة عندك على الجهاز، مش على حساب.",
      empty:"مفيش حاجة في المفضلة لسه.", emptyCta:"شوف الهدايا",
      remove:"شيل", add:"أضف للسلة", added:"اتضافت للسلة"
    },
    account:{
      title:"بياناتي", eyebrow:"على الجهاز ده", lead:"بنحفظ بياناتك في المتصفح ده بس، عشان ماتكتبهاش كل مرة. مفيش حساب ومفيش باسورد.",
      formTitle:"بيانات التوصيل", save:"احفظ البيانات", saved:"اتحفظت.",
      ordersTitle:"طلباتك من المتصفح ده", noOrders:"مفيش طلبات محفوظة لسه. أول طلب هيتحفظ هنا.",
      reorder:"اطلب تاني", total:"الإجمالي", payment:"طريقة الدفع", clear:"امسح كل الطلبات", cleared:"اتمسحت."
    },
    help:{
      title:"المساعدة", eyebrow:"التوصيل والدفع والاسترجاع", lead:"كل اللي بنقوله في التوصيل والدفع والاسترجاع، في مكان واحد.",
      payTitle:"الدفع", payBody:"الدفع عند الاستلام، أو إنستاباي، أو فودافون كاش على {n}. مفيش دفع أونلاين على الموقع.",
      shipTitle:"الشحن", shipBody:"بنشحن لجميع محافظات مصر. مصاريف التوصيل بتتحدد على حسب المحافظة، وبنأكدها معاك على واتساب قبل ما الطلب يطلع.",
      backTitle:"الاسترجاع", backBody:"الاسترجاع والاستبدال خلال ١٤ يوم، بشرط إن القطعة متستخدمة وفي علبتها. الشمع اللي اتفتح والقطع المخصوصة مش بترجع.",
      careTitle:"العناية", careBody:"ابعد المجوهرات عن العطر والكلور والمية. امسح البورسلين بإيدك. قصّ الفتيل ٥ مم قبل كل مرة، ومتسيبش شمعة مشتعلة لوحدها.",
      orderCta:"اطلب على واتساب", cartCta:"روح للسلة"
    }
  };

  /* الشروط والخصوصية والكوكيز: الهيكل جاهز والنصوص بتتكتب هنا، مكان واحد لكل صفحة */
  ar.policy = {
    terms:{ title:"الشروط", eyebrow:"الشروط والأحكام", lead:"الشروط اللي بنتعامل بيها في المتجر.", empty:"التفاصيل بتتكتب وبتنزل هنا.",
      sections:[ {h:"الطلبات", body:""}, {h:"الدفع", body:""}, {h:"التوصيل", body:""}, {h:"الاسترجاع والاستبدال", body:""} ] },
    privacy:{ title:"الخصوصية", eyebrow:"خصوصيتك", lead:"إيه اللي بنحتفظ بيه، وفين.", empty:"التفاصيل بتتكتب وبتنزل هنا.",
      sections:[ {h:"البيانات اللي بنحتفظ بيها", body:""}, {h:"الطلبات والواتساب", body:""}, {h:"مشاركة البيانات", body:""} ] },
    cookies:{ title:"الكوكيز", eyebrow:"الكوكيز", lead:"إيه اللي بيتحفظ في المتصفح وإزاي تشيله.", empty:"التفاصيل بتتكتب وبتنزل هنا.",
      sections:[ {h:"إيه اللي بنحفظه في المتصفح", body:""}, {h:"إزاي تشيله", body:""} ] }
  };

  ar.a11y.discoverAll = "شوف الكل";

  ar.collection = {
    breadcrumb:["الرئيسية","الهدايا"],
    title:"هدايا",
    titles:{ gifts:"هدايا", bags:"شنط", accessories:"أكسسوارات", perfumes:"عطور", flowers:"ورد", mugs:"مجات", boxes:"علب", "under-1000":"تحت ١٠٠٠ جنيه" },
    description:"حاجات صغيرة ومصنوعة كويس، لعيد ميلاد أو فرح أو شكر أو يوم محتاج هدية. كل طلب بيطلع مغلّف بالشريطة وبكارت مكتوب بإيدينا.",
    occHeading:{ birthday:"هدايا عيد ميلاد", wedding:"هدايا فرح", thanks:"هدايا شكر", baby:"هدايا مولود جديد", home:"هدايا بيت جديد" },
    occCopy:{
      birthday:"حاجة تحس إنها يوم، مش واجب. اختار السعر، وإحنا نغلّف ونكتب الكارت.",
      wedding:"للعروسين أو للسفرة. بورسلين ولؤلؤ وشريطة، جاهزة تتسلّم.",
      thanks:"شكر قصير ومحترم. مغلّف ومعلّق عليه تاج ومكتوب بإيد، عشان يوصل زي ما قصدت.",
      baby:"صغيرة وناعمة وأمان تتشال. مفيش حاجة حادة ولا حاجة محتاجة شرح.",
      home:"لأول شقة أو مطبخ جديد أو باب لسه خد مفتاحه. حاجات دافية بتستخدم."
    },
    priceHeading:{ "under-500":"تحت ٥٠٠ جنيه", "under-1000":"تحت ١٠٠٠ جنيه", "over-1000":"فوق ١٠٠٠ جنيه" },
    priceCopy:{
      "under-500":"الصغيرين اللي برضه بيوصلوا مغلّفين صح. كروت وعلب وأطباق صغيرة.",
      "under-1000":"تحت الألف، ومغلّف كأنه أغلى.",
      "over-1000":"قطع المناسبات الكبيرة، والناس اللي بتصرف عليهم."
    },
    allOccasions:"كل المناسبات",
    allPrices:"كل الأسعار",
    allTypes:"كل الأنواع",
    filterOccasion:"المناسبة",
    filterPrice:"السعر",
    filterType:"النوع",
    clear:"شيل الفلاتر",
    clearOne:"مسح",
    sortLabel:"ترتيب",
    sortOptions:["الأنسب","السعر من الأقل","السعر من الأعلى","الأحدث"],
    resultsOne:"هدية",
    resultsMany:"هدية",
    emptyTitle:"مفيش حاجة بالشكل ده",
    emptyBody:"مفيش قطعة بتجمع الفلترين مع بعض. شيل واحد وجرّب تاني.",
    emptyCta:"شوف كل الهدايا",
    emptyCatTitle:"قريب",
    emptyCatBody:"القسم ده لسه بنملاه. لو محتاج حاجة منه دلوقتي، كلّمنا على واتساب وإحنا نجهزهالك."
  };

  ar.product = Object.assign({}, ar.product, {
    wishlist:"أضف للمفضلة", colour:"اللون", quantity:"الكمية", addToBag:"أضف للسلة",
    cardEyebrow:"جوّه السعر، مش زيادة",
    cardTitle:"الكارت",
    cardNote:"انت بتكتبها هنا. إحنا بنكتبها بالحبر، بنربطها بالشريطة، وبنعلّق تاج القلب على الفيونكة. ببلاش مع كل هدية.",
    cardPaper:"الورق",
    cardPapers:["زهري","عاجي","أسود"],
    cardTo:"إلى", cardToPlaceholder:"اسمه",
    cardMsg:"رسالتك", cardMsgPlaceholder:"سطر أو اتنين. خلّيها قصيرة، إحنا بنكتبها بإيدينا.",
    cardFrom:"من", cardFromPlaceholder:"اسمك",
    cardPreview:"اللي هيشوفه",
    cardEmpty:"رسالتك هتظهر هنا وانت بتكتب.",
    cardDefault:"كل سنة وانتي طيبة، وعقبال سنين حلوة.",
    codTitle:"الدفع عند الاستلام",
    codNote:"بتدفع للمندوب وقت ما العلبة تبقى في إيدك، في أي محافظة.",
    shipTitle:SHIP_AR,
    shipNote:SHIPNOTE_AR,
    orderWa:"اطلب القطعة دي على واتساب",
    waMsg:"أهلاً، عايز {name} ({price})، ومعاها كارت مكتوب بإيد.",
    added:"اتضافت للسلة",
    deliveryTitle:"التوصيل",
    deliveryNote:SHIP_AR,
    detailsTitle:"الوصف والتفاصيل",
    shippingTitle:"التوصيل والاسترجاع",
    shippingBody:SHIP_AR + "، والدفع عند الاستلام. الاسترجاع والاستبدال خلال ١٤ يوم، بشرط إن القطعة متستخدمة وفي علبتها. الشمع اللي اتفتح والقطع المخصوصة مش بترجع.",
    careTitle:"العناية",
    careBody:"ابعد المجوهرات عن العطر والكلور والمية. امسح البورسلين بإيدك. قصّ الفتيل ٥ مم قبل كل مرة، ومتسيبش شمعة مشتعلة لوحدها.",
    giftTitle:"خدمة الهدية",
    giftBody:"كل طلب بيطلع بورق زهري وشريطة ساتان وكارت مكتوب بإيد، من غير أي زيادة. اكتب رسالتك هنا، أو قولنا نشيل السعر من الفاتورة.",
    related:"ممكن يعجبك كمان",
    articleNo:"رقم القطعة",
    materialLabel:"الخامة",
    sizeLabel:"المقاس",
    expertTitle:"اسأل حد متخصص",
    expertBody:"مش متأكد من المقاس أو الريحة؟ بنساعدك تختار."
  });

  ar.productDetail = {
    "petal-candle": { body:"مصبوبة بإيد في دفعات صغيرة. بتفتح على الورد والفاوانيا وتستقر على مسك ناعم. البرطمان الزجاجي المصنفر معمول يتفضل ويتعاد تعبئته.", material:"شمع صويا، زجاج مصنفر", size:"٢٢٠ جم، ٤٥ ساعة إضاءة" },
    "rose-pendant": { body:"حجر كوارتز وردي واحد مصقول على سلسلة رفيعة مطلية بالذهب. طوله بيرتاح تحت الرقبة، وخفيف لدرجة إنك تنسى إنك لابسه.", material:"كوارتز وردي، نحاس مطلي بالذهب ١٨", size:"سلسلة ٤٥ سم، حجر ٨ مم" },
    "heart-dish": { body:"مشغولة ومزجّجة بإيد في ورشة صغيرة في القاهرة، فمفيش طبقين زي بعض. معمولة للخواتم والحلقان والحاجات اللي بتشيلها قبل النوم.", material:"ستون وير مزجّج", size:"٩ × ٩ سم" },
    "ribbon-box": { body:"علبة صغيرة بورق زهري، مربوطة بشريطة ساتان ومخلّصة بتاج. ضيفها على أي طلب وإحنا نغلّف الهدية جواها.", material:"ورق معاد تدويره، شريطة ساتان", size:"١٢ × ١٢ × ٦ سم" },
    "hammered-hoops": { body:"حلقان خفيفة مطرقة بلمعة هادية بتلقط نور الشمع. نحاس مطلي بالذهب، بقفل مفصلي بيثبت.", material:"نحاس مطلي بالذهب ١٨", size:"١٨ مم" },
    "marble-tray": { body:"صينية بيضاوية ضحلة من رخام زهري بحافة نحاس رفيعة. للطرقة أو جنب السرير أو ركن المكتب.", material:"رخام، نحاس", size:"١٦ × ١٠ سم" },
    "everyday-set": { body:"أكتر تلات قطع بتتبعت كهدية، في علبة واحدة: شمعة بتلة، وطبق القلب، وكارت مكتوب عليه رسالتك.", material:"شمع صويا، ستون وير، ورق قطني", size:"في علبة هدايا" },
    "silk-scarf": { body:"مربع من حرير التوت بحافة ملفوفة بإيد، بلون زهري بيليق على الكل. اربطه على الشعر أو الرقبة أو الشنطة.", material:"حرير توت طبيعي ١٠٠٪", size:"٥٥ × ٥٥ سم" },
    "bud-vase": { body:"فازة بورسلين صغيرة مزجّجة بلون عاجي دافي وقاعدة زهرية. واسعة لتلات أفرع، وصغيرة تنفع جنب السرير.", material:"بورسلين مزجّج", size:"١١ سم" },
    "card-set": { body:"تمانية كروت كريمي، مضغوطة بحرف قلب واحد، مع مظاريف زهرية. فاضية من جوه لأنك هتقولها أحسن.", material:"ورق قطني", size:"٨ كروت، A6" },
    "pearl-drops": { body:"لؤلؤة طبيعية واحدة على خطاف رفيع مطلي بالذهب. الحلق اللي بيتحفظ للأفراح، وللأيام اللي محتاجة فرح.", material:"لؤلؤ طبيعي، نحاس مطلي بالذهب ١٨", size:"طول التدلية ٢.٥ سم" },
    "candle-duo": { body:"شمعتين في زجاج مصنفر، تين وورد، في علبة ورق زهري. واحدة للصالة وواحدة للحمام.", material:"شمع صويا، زجاج مصنفر", size:"٢ × ١٦٠ جم" }
  };

  ar.search = {
    title:"بحث",
    resultsFor:"نتايج",
    noResults:"مفيش نتايج للكلمة دي. جرّب كلمة أوسع، أو ابدأ من المناسبة.",
    suggestion:"جرّب: شمعة، دلاية، علبة هدايا",
    byOccasion:"ابدأ من المناسبة",
    byIdea:"أو من فكرة هدية",
    ideas:["تحت ٥٠٠ جنيه","تحت ١٠٠٠ جنيه","هدية فرح","حاجة لبيت جديد","شمعة"],
    hint:"دوّر بالاسم أو بالمناسبة أو بالفكرة. جرّب: فرح، شمعة، أو تحت ٥٠٠.",
    clear:"امسح البحث",
    foundOne:"هدية",
    foundMany:"هدية"
  };

  ar.bag.cardLine = "الكارت:";

  /* ---- order flow ---- */
  ar.order = {
    title:"السلة",
    empty:"السلة فاضية دلوقتي.",
    emptyCta:"شوف الهدايا",
    itemsHead:"اللي في السلة",
    qty:"الكمية",
    remove:"شيل",
    lineTotal:"الإجمالي",
    subtotal:"مجموع المنتجات",
    delivery:"التوصيل",
    deliveryTbd:"التوصيل بيتحدد حسب المحافظة",
    total:"الإجمالي",
    cod:"الدفع عند الاستلام، إنستاباي، أو فودافون كاش — مفيش دفع أونلاين",
    payTitle:"طريقة الدفع",
    payLabels:{ cod:"الدفع عند الاستلام", instapay:"إنستاباي", vodafone:"فودافون كاش" },
    payHintCod:"هتدفع للمندوب لما الطلب يوصلك.",
    payHintTransfer:"حوّل على {n} وابعت صورة التحويل على واتساب الطلبات عشان نأكد الطلب.",
    formTitle:"بيانات التوصيل",
    formNote:"اكتب بياناتك وهنكلمك على واتساب نأكد الطلب.",
    name:"الاسم", namePh:"الاسم بالكامل",
    phone:"رقم الموبايل", phonePh:"01xxxxxxxxx",
    gov:"المحافظة", govPh:"اختار المحافظة",
    address:"العنوان", addressPh:"الشارع، رقم العمارة، الدور، وعلامة مميزة",
    giftNote:"كارت الهدية (اختياري)", giftNotePh:"اكتب اللي عايزه يتكتب على الكارت",
    note:"ملاحظات (اختياري)", notePh:"أي حاجة محتاجين نعرفها",
    confirm:"أكد الطلب على واتساب",
    previewTitle:"الرسالة اللي هتتبعت",
    previewHint:"دي الرسالة اللي هتفتح في واتساب، فيها طلبك كامل.",
    errName:"اكتب اسمك",
    errPhone:"اكتب رقم موبايل مصري صح — ١١ رقم يبدأ بـ ٠١٠ أو ٠١١ أو ٠١٢ أو ٠١٥",
    errGov:"اختار المحافظة",
    errAddress:"اكتب العنوان بالتفصيل",
    msgTitle:"طلب جديد من الموقع",
    msgItems:"الطلب",
    msgCustomer:"البيانات",
    msgTotal:"الإجمالي",
    msgCod:"الدفع عند الاستلام.",
    msgPay:"طريقة الدفع",
    msgPayTo:"حوّل على الرقم",
    msgPayShot:"ابعت صورة التحويل على نفس المحادثة عشان نأكد الطلب."
  };





  ar.products["test-piece"] = { name:"شمعة بتلة — تجربة", desc:"منتج مؤقت لتجربة مسار الطلب" };

})();
