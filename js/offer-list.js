// =====================================================================
//  TODAY'S SPECIAL OFFER  -  OFFER SETS (round robin, every 24 hours)
//
//  The website shows ONE set at a time. Each set runs for 24 hours, then
//  the next set takes over by itself. After the last set it goes back to
//  Set 1, again and again. With only one set, that set simply stays.
//
//  NO DATES ARE USED ANYWHERE. The sets rotate only by counting hours, so
//  the offers always show - nothing is ever hidden because of a date.
//
//  SELVAM_OFFER_CHANGE_AT : the time of day (Indian time, 24-hour clock)
//                           when the offers change. "10:00" = every day at
//                           10:00 AM, "21:30" = every day at 9:30 PM.
//
//  To add a set: add another [ ... ] block at the END of SELVAM_OFFER_SETS.
//  (Adding a set in the middle changes which set is showing right now.)
//
//  Each product:
//   name   : product name shown on the card
//   model  : INGCO model / item number (or "")
//   img    : photo from the images/products/ folder
//   price  : normal price in rupees, shown crossed out
//   offer  : offer price in rupees
//   link   : WhatsApp catalogue link of this product (Share > Copy link).
//            If left out, the button opens a chat with a ready message.
//  Use YOUR SELLING PRICE only (never the dealer price).
// =====================================================================
window.SELVAM_OFFER_CHANGE_AT = "10:00";

window.SELVAM_OFFER_SETS = [
  // ---------- SET 1 : cordless combo kits (prices as in the WhatsApp catalogue) ----------
  [
    { name: "Cordless Combo Kit \u2013 3 Impact Wrenches", model: "COSLI260788", img: "images/products/combo-cosli260788.webp", price: 29000, offer: 20999.24 },
    // { name: "Cordless Combo Kit \u2013 Impact Drill & Wrench", model: "CKLI20286", img: "images/products/combo-ckli20286.webp", price: 10300, offer: 8899 },
    { name: "Cordless Combo Kit \u2013 Grinder & Impact Drill", model: "CKLI2025610", img: "images/products/combo-ckli2025610.webp", price: 13300, offer: 10499 },
    { name: "Cordless Combo Kit \u2013 Impact Wrench & Lamp", model: "COSLI23056", img: "images/products/combo-cosli23056.webp", price: 8500, offer: 6499 }
  ]
];
