// =====================================================================
//  TODAY'S SPECIAL OFFER  -  OFFER SETS (round robin, every 24 hours)
//
//  The website shows ONE set at a time. Each set runs for exactly 24 hours,
//  then the next set takes over by itself. After the last set it goes back
//  to Set 1, again and again. Nothing depends on calendar dates or midnight.
//
//  SELVAM_OFFER_START : the exact moment (Indian time) when Set 1 begins,
//                       written "HH:MM". Set this ONCE to the time
//                       you upload the site. Every 24 hours after that moment
//                       the next set shows (if you start at 10:00, the offers
//                       change every day at 10:00).
//
//  To add a set: add another [ ... ] block at the END of SELVAM_OFFER_SETS.
//  (Adding a set in the middle changes which set is showing right now.)
//
//  Each product:
//   name   : product name shown on the card
//   model  : INGCO model / item number (or "")
//   desc   : (optional) one short line about what is in the box
//   img    : photo from the images/products/ folder
//   price  : (optional) normal price in rupees, shown crossed out
//   offer  : (optional) offer price in rupees
//            If price/offer are left out, the card says "ask on WhatsApp".
//   link   : (optional) WhatsApp catalogue link of this product
//  Use YOUR SELLING PRICE only (never the dealer price).
// =====================================================================
window.SELVAM_OFFER_START = "10:00";

window.SELVAM_OFFER_SETS = [
  // ---------- SET 1 : cordless combo kits (packed in carrying case) ----------
  [
    { name: "Cordless Combo Kit \u2013 3 Impact Wrenches", model: "COSLI260788", desc: "20V \u00B7 1350 / 850 / 405 Nm wrenches \u00B7 2\u00D75.0Ah batteries \u00B7 charger \u00B7 carry case", img: "images/products/combo-cosli260788.webp" },
    { name: "Cordless Combo Kit \u2013 Wrench, Ratchet & Lamp", model: "COSLI260882", desc: "20V \u00B7 impact wrench + drive ratchet + work lamp \u00B7 2\u00D74.0Ah \u00B7 charger \u00B7 carry case", img: "images/products/combo-cosli260882.webp" },
    { name: "Cordless Combo Kit \u2013 Impact Drill & Wrench", model: "CKLI20286", desc: "20V \u00B7 impact drill + impact wrench \u00B7 2\u00D72.0Ah \u00B7 charger \u00B7 47 pcs accessories \u00B7 carry case", img: "images/products/combo-ckli20286.webp" },
    { name: "Cordless Combo Kit \u2013 Grinder & Impact Drill", model: "CKLI2025610", desc: "20V \u00B7 angle grinder + impact drill \u00B7 2\u00D74.0Ah \u00B7 charger \u00B7 carry case", img: "images/products/combo-ckli2025610.webp" }
  ],
  // ---------- SET 2 : combo kit + tool sets (packed in carrying case) ----------
  [
    { name: "Cordless Combo Kit \u2013 Drill & Laser Distance", model: "CKLI20686", desc: "20V impact drill + 85 m laser distance detector \u00B7 2\u00D72.0Ah \u00B7 charger \u00B7 carry case", img: "images/products/combo-ckli20686.webp" },
    { name: "148 Pcs Tools Set with Cordless Drill", model: "HKTHP41482", desc: "148-piece hand tool set with 12V cordless drill \u00B7 carry case", img: "images/products/combo-hkthp41482.webp", link: "https://wa.me/p/29973712092233252/918668029882" },
    { name: "166 Pcs Tools Set with Cordless Drill", model: "HKTHP41662", desc: "166-piece hand tool set with 20V cordless impact drill \u00B7 carry case", img: "images/products/combo-hkthp41662.webp" }
  ]
];
