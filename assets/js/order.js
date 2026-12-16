/* Order flow helpers: the shop's number, the governorate list, the phone check.
   Money and copy stay in the page code; nothing here invents a fee. */
(function(){
  const CFG = window.SH_CONFIG || {};
  const O = CFG.order || {};
  const PH = window.SH_PLACEHOLDERS || {};

  /* key, Arabic name, English name — the cart speaks the page's language */
  const GOVS = [
    ["cairo","القاهرة","Cairo"],["giza","الجيزة","Giza"],["alexandria","الإسكندرية","Alexandria"],["qalyubia","القليوبية","Qalyubia"],
    ["sharqia","الشرقية","Sharqia"],["dakahlia","الدقهلية","Dakahlia"],["beheira","البحيرة","Beheira"],["monufia","المنوفية","Monufia"],
    ["gharbia","الغربية","Gharbia"],["kafr-el-sheikh","كفر الشيخ","Kafr El-Sheikh"],["damietta","دمياط","Damietta"],["port-said","بورسعيد","Port Said"],
    ["ismailia","الإسماعيلية","Ismailia"],["suez","السويس","Suez"],["north-sinai","شمال سيناء","North Sinai"],["south-sinai","جنوب سيناء","South Sinai"],
    ["beni-suef","بني سويف","Beni Suef"],["fayoum","الفيوم","Fayoum"],["minya","المنيا","Minya"],["assiut","أسيوط","Assiut"],
    ["sohag","سوهاج","Sohag"],["qena","قنا","Qena"],["luxor","الأقصر","Luxor"],["aswan","أسوان","Aswan"],
    ["red-sea","البحر الأحمر","Red Sea"],["new-valley","الوادي الجديد","New Valley"],["matrouh","مطروح","Matrouh"]
  ];

  window.SH_ORDER = {
    whatsapp(){
      const raw = String(O.whatsapp || PH.whatsapp || "");
      return raw.replace(/\D/g,"");
    },
    /* the number customers call, and transfer to on InstaPay / Vodafone Cash */
    contact(){
      return String(O.contact || "").replace(/\D/g,"");
    },
    /* the payment methods, straight from config, in the order they are listed */
    payments(){
      return Array.isArray(O.payments) ? O.payments.filter(p=>p && p.key) : [];
    },
    needsTransfer(key){
      const p = (Array.isArray(O.payments)?O.payments:[]).find(x=>x && x.key===key);
      return !!(p && p.transfer);
    },
    governorates: GOVS,
    govName(key, lang){ const g = GOVS.find(x=>x[0]===key); return g ? (lang==='en'?g[2]:g[1]) : ""; },
    fee(key){
      const v = (O.delivery || {})[key];
      return (typeof v === "number" && v >= 0) ? v : null;
    },
    /* Egyptian mobile: 010 / 011 / 012 / 015 and nine more digits.
       Accepts +20, 0020, 20 or 0 in front. */
    phoneOk(value){
      let d = String(value || "").replace(/[^\d+]/g,"").replace(/^\+/,"");
      d = d.replace(/^00/,"").replace(/^20/,"0");
      return /^01[0125]\d{8}$/.test(d);
    },
    phoneNormal(value){
      let d = String(value || "").replace(/[^\d+]/g,"").replace(/^\+/,"");
      d = d.replace(/^00/,"").replace(/^20/,"0");
      return d;
    }
  };
})();
