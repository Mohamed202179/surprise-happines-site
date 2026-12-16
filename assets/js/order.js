/* Order flow helpers: the shop's number, the governorate list, the phone check.
   Money and copy stay in the page code; nothing here invents a fee. */
(function(){
  const CFG = window.SH_CONFIG || {};
  const O = CFG.order || {};
  const PH = window.SH_PLACEHOLDERS || {};

  const GOVS = [
    ["cairo","القاهرة"],["giza","الجيزة"],["alexandria","الإسكندرية"],["qalyubia","القليوبية"],
    ["sharqia","الشرقية"],["dakahlia","الدقهلية"],["beheira","البحيرة"],["monufia","المنوفية"],
    ["gharbia","الغربية"],["kafr-el-sheikh","كفر الشيخ"],["damietta","دمياط"],["port-said","بورسعيد"],
    ["ismailia","الإسماعيلية"],["suez","السويس"],["north-sinai","شمال سيناء"],["south-sinai","جنوب سيناء"],
    ["beni-suef","بني سويف"],["fayoum","الفيوم"],["minya","المنيا"],["assiut","أسيوط"],
    ["sohag","سوهاج"],["qena","قنا"],["luxor","الأقصر"],["aswan","أسوان"],
    ["red-sea","البحر الأحمر"],["new-valley","الوادي الجديد"],["matrouh","مطروح"]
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
    govName(key){ const g = GOVS.find(x=>x[0]===key); return g ? g[1] : ""; },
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
