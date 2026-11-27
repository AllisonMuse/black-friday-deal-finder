// PriceHound deal data — 40 Black Friday / Cyber Monday 2026 deals.
// Every price below was read by the maker on 27 Nov 2026, either on the
// store's own page or in a deals roundup that names the store and its price.
// Fields: name, category, store, sale, usual (USD), link, source, verdict,
// evidence. Verdicts: new-low | strong | solid | routine.
// checked: 27 Nov 2026 for every deal; source names where the price was read.

export const CHECKED_DATE = "27 Nov 2026";

export const DEALS = [
  {
    id: 1,
    name: "TCL 65-inch 4K UHD HDR Smart TV with Fire TV (2026)",
    category: "TVs",
    store: "Best Buy",
    sale: 229.99,
    usual: 469.99,
    link: "https://corporate.bestbuy.com/2026/black-friday-sale-deals/",
    source: "Best Buy Black Friday release, 17 Nov 2026",
    verdict: "strong",
    evidence: "Best Buy's headline TV doorbuster, $240 off. Adobe expects TV discounts to peak near 23% on Black Friday; this is 51%."
  },
  {
    id: 2,
    name: "Insignia 40-inch F40 Series Full HD Smart Fire TV",
    category: "TVs",
    store: "Best Buy",
    sale: 89.99,
    usual: 149.99,
    link: "https://corporate.bestbuy.com/2026/black-friday-sale-deals/",
    source: "Best Buy Black Friday release, 17 Nov 2026",
    verdict: "solid",
    evidence: "A real 40% cut on a budget Fire TV, $60 off in Best Buy's own announced sale."
  },
  {
    id: 3,
    name: "Apple MacBook Air 13-inch (M5, 16GB/512GB, Midnight)",
    category: "Laptops",
    store: "Best Buy",
    sale: 999,
    usual: 1299,
    link: "https://www.bestbuy.com/product/apple-macbook-air-13-inch-laptop-m5-chip-with-10-core-cpu-and-8-core-gpu-16gb-memory-512gb-ssd-midnight/JJGCQLKXL7/sku/6397846",
    source: "bestbuy.com product page, read 27 Nov 2026",
    verdict: "solid",
    evidence: "$300 off — but Amazon's $989 on the same MacBook beats it. See the Amazon listing below before you buy."
  },
  {
    id: 4,
    name: "Apple MacBook Air 13-inch (M5, 16GB/512GB)",
    category: "Laptops",
    store: "Amazon",
    sale: 989,
    usual: 1299,
    link: "https://www.amazon.com/s?k=MacBook+Air+13+M5&tag=beebulletin-20",
    source: "9to5Toys, 23 Nov 2026",
    verdict: "new-low",
    evidence: "$310 off, Amazon's lowest price ever for this MacBook. It beats Apple's $200 gift card and the $1,199 education price."
  },
  {
    id: 5,
    name: "Apple MacBook Neo 256GB",
    category: "Laptops",
    store: "Amazon",
    sale: 650,
    usual: 700,
    link: "https://www.amazon.com/s?k=MacBook+Neo&tag=beebulletin-20",
    source: "9to5Toys, 22 Nov 2026",
    verdict: "routine",
    evidence: "Only $50 off — and Apple's education store lists the Neo from $599, so this 'deal' costs more than the student price."
  },
  {
    id: 6,
    name: "HP OmniBook 5 14-inch 2K OLED Touchscreen Laptop",
    category: "Laptops",
    store: "Best Buy",
    sale: 449.99,
    usual: 799.99,
    link: "https://corporate.bestbuy.com/2026/black-friday-sale-deals/",
    source: "Best Buy Black Friday release, 17 Nov 2026",
    verdict: "strong",
    evidence: "$350 off (44%) a current OLED touchscreen laptop — the deepest Windows laptop cut Best Buy announced."
  },
  {
    id: 7,
    name: "Sony WH-1000XM5 Wireless Noise-Cancelling Headphones",
    category: "Audio",
    store: "Best Buy",
    sale: 169,
    usual: 398,
    link: "https://corporate.bestbuy.com/2026/black-friday-sale-deals/",
    source: "Best Buy Black Friday release, 17 Nov 2026",
    verdict: "new-low",
    evidence: "$229 off (58%) — far past the ~30% peak electronics discount Adobe forecasts. The flagship noise-cancelling pick at its lowest."
  },
  {
    id: 8,
    name: "Beats 360 Wireless Over-Ear Headphones",
    category: "Audio",
    store: "Amazon",
    sale: 249,
    usual: 349,
    link: "https://www.amazon.com/s?k=Beats+360+Wireless&tag=beebulletin-20",
    source: "9to5Toys, 22 Nov 2026",
    verdict: "solid",
    evidence: "$100 off a current Beats over-ear. A fair cut, not a record low."
  },
  {
    id: 9,
    name: "JBL PartyBox Stage 320 Portable Party Speaker",
    category: "Audio",
    store: "Amazon",
    sale: 440,
    usual: 630,
    link: "https://www.amazon.com/s?k=JBL+PartyBox+Stage+320&tag=beebulletin-20",
    source: "9to5Toys, 20 Nov 2026",
    verdict: "solid",
    evidence: "$190 off (30%) a big party speaker — right at the forecast peak discount for electronics."
  },
  {
    id: 10,
    name: "Sonos Arc Ultra 9.1.4ch Soundbar Bundle",
    category: "Audio",
    store: "Costco",
    sale: 849.99,
    usual: 1099.99,
    link: "https://www.costco.com/o/-/black-friday",
    source: "costco.com Black Friday page, read 27 Nov 2026",
    verdict: "strong",
    evidence: "$250 off the flagship soundbar bundle, plus a $60 gift card and a $79 wall-mount voucher in the box."
  },
  {
    id: 11,
    name: "Sonos Era 100 Wireless Smart Speaker (2-pack)",
    category: "Audio",
    store: "Costco",
    sale: 329.99,
    usual: 409.99,
    link: "https://www.costco.com/o/-/black-friday",
    source: "costco.com Black Friday page, read 27 Nov 2026",
    verdict: "solid",
    evidence: "$80 off the two-pack, with a coupon for 30% off Sonos accessories included."
  },
  {
    id: 12,
    name: "Apple AirPods Max 2",
    category: "Audio",
    store: "Amazon",
    sale: 419,
    usual: 549,
    link: "https://www.amazon.com/s?k=AirPods+Max+2&tag=beebulletin-20",
    source: "9to5Toys, 22 Nov 2026",
    verdict: "strong",
    evidence: "$130 off. The price fell from $429 on 19 Nov to $419 — still dropping into Black Friday."
  },
  {
    id: 13,
    name: "Apple AirPods Pro 3",
    category: "Apple & Wearables",
    store: "Amazon",
    sale: 149,
    usual: 249,
    link: "https://www.amazon.com/s?k=AirPods+Pro+3&tag=beebulletin-20",
    source: "9to5Toys, 23 Nov 2026",
    verdict: "new-low",
    evidence: "$100 off, Amazon's lowest price ever on AirPods Pro 3. Also $149.99 at Best Buy and $149 at Walmart."
  },
  {
    id: 14,
    name: "Apple Watch Series 12 GPS 42mm",
    category: "Apple & Wearables",
    store: "Amazon",
    sale: 299,
    usual: 399,
    link: "https://www.amazon.com/s?k=Apple+Watch+Series+12&tag=beebulletin-20",
    source: "9to5Toys, 23 Nov 2026",
    verdict: "solid",
    evidence: "$100 off the new flagship watch — an all-time low on several colours, $30 below the previous cut."
  },
  {
    id: 15,
    name: "Apple Watch SE 3 40mm",
    category: "Apple & Wearables",
    store: "Amazon",
    sale: 179,
    usual: 249,
    link: "https://www.amazon.com/s?k=Apple+Watch+SE+3&tag=beebulletin-20",
    source: "9to5Toys, 22 Nov 2026",
    verdict: "new-low",
    evidence: "$70 off and an all-time low, $20 below the previous best price on this watch."
  },
  {
    id: 16,
    name: "iPad mini (A20 Pro, OLED) 128GB",
    category: "Apple & Wearables",
    store: "Amazon",
    sale: 599,
    usual: 699,
    link: "https://www.amazon.com/s?k=iPad+mini&tag=beebulletin-20",
    source: "9to5Toys, 23 Nov 2026",
    verdict: "solid",
    evidence: "$100 off a model that only went on sale 6 Nov — an early cut, though Apple raised iPad list prices in June."
  },
  {
    id: 17,
    name: "Apple AirTag 2 (1-pack)",
    category: "Apple & Wearables",
    store: "Amazon",
    sale: 23,
    usual: 29,
    link: "https://www.amazon.com/s?k=AirTag+2&tag=beebulletin-20",
    source: "9to5Toys, 22 Nov 2026",
    verdict: "solid",
    evidence: "$6 off the new tracker. Best Buy and Walmart list it at $18, so compare before you buy."
  },
  {
    id: 18,
    name: "Apple TV 4K",
    category: "Apple & Wearables",
    store: "Amazon",
    sale: 289,
    usual: 299,
    link: "https://www.amazon.com/s?k=Apple+TV+4K&tag=beebulletin-20",
    source: "9to5Toys, 20 Nov 2026",
    verdict: "routine",
    evidence: "Only $10 off — and Apple excludes it from its gift-card event. The weakest Apple cut on this page."
  },
  {
    id: 19,
    name: "Amazon Fire TV Stick 4K (2026)",
    category: "Smart Home",
    store: "Amazon",
    sale: 20,
    usual: 60,
    link: "https://www.amazon.com/s?k=Fire+TV+Stick+4K&tag=beebulletin-20",
    source: "9to5Toys, 22 Nov 2026",
    verdict: "new-low",
    evidence: "$40 off (67%) — Amazon's own streamer at its deepest cut. The classic Black Friday doorbuster."
  },
  {
    id: 20,
    name: "Google Home Speaker",
    category: "Smart Home",
    store: "Amazon",
    sale: 80,
    usual: 100,
    link: "https://www.amazon.com/s?k=Google+Home+Speaker&tag=beebulletin-20",
    source: "9to5Toys, 22 Nov 2026",
    verdict: "solid",
    evidence: "$20 off a current smart speaker. A fair cut, not a record low."
  },
  {
    id: 21,
    name: "Blink Mini Camera",
    category: "Smart Home",
    store: "Amazon",
    sale: 14,
    usual: 35,
    link: "https://www.amazon.com/s?k=Blink+Mini&tag=beebulletin-20",
    source: "9to5Toys, 20 Nov 2026",
    verdict: "strong",
    evidence: "60% off — from $14, the cheapest way into a home camera this week."
  },
  {
    id: 22,
    name: "GoPro HERO13 Black Action Camera Bundle",
    category: "Cameras",
    store: "Costco",
    sale: 339.99,
    usual: 419.99,
    link: "https://www.costco.com/o/-/black-friday",
    source: "costco.com Black Friday page, read 27 Nov 2026",
    verdict: "strong",
    evidence: "$80 off the bundle — a 128GB microSD card, a case and two Enduro batteries included."
  },
  {
    id: 23,
    name: "Insta360 X6 8K 360 Action Camera Bundle",
    category: "Cameras",
    store: "Costco",
    sale: 629.99,
    usual: 699.99,
    link: "https://www.costco.com/o/-/black-friday",
    source: "costco.com Black Friday page, read 27 Nov 2026",
    verdict: "routine",
    evidence: "Only $70 off (10%) — a real cut on a new camera, but a modest one for Black Friday."
  },
  {
    id: 24,
    name: "Nintendo Switch 2 + Mario Kart World Bundle",
    category: "Gaming",
    store: "Best Buy",
    sale: 499.99,
    usual: 549.99,
    link: "https://www.bestbuy.com/product/switch-2-mario-kart-world-bundle/J7GSL57WWG/sku/6689812",
    source: "nintendo.com Black Friday page, read 27 Nov 2026",
    verdict: "solid",
    evidence: "$50 off, plus a 3-month Switch Online membership in the box — $87.98 of combined value, per Nintendo."
  },
  {
    id: 25,
    name: "Nintendo Switch 2 + Nintendo Switch Sports Resort Bundle",
    category: "Gaming",
    store: "Nintendo",
    sale: 529.99,
    usual: 557.97,
    link: "https://www.nintendo.com/store/products/nintendo-switch-2-nintendo-switch-sports-resort-bundle-129088/",
    source: "nintendo.com Black Friday page, read 27 Nov 2026",
    verdict: "routine",
    evidence: "$27.98 of bundle value, not a price cut on the console — the saving is the game and membership, priced separately."
  },
  {
    id: 26,
    name: "Donkey Kong Bananza (Nintendo Switch 2)",
    category: "Gaming",
    store: "Amazon",
    sale: 49,
    usual: 69,
    link: "https://www.amazon.com/s?k=Donkey+Kong+Bananza+Nintendo+Switch+2&tag=gamep3-20",
    source: "Tom's Guide, 23 Nov 2026",
    verdict: "new-low",
    evidence: "$20 off and its lowest price ever. Nintendo's own $20-off week runs 22–29 Nov."
  },
  {
    id: 27,
    name: "Kirby Air Riders (Nintendo Switch 2)",
    category: "Gaming",
    store: "Amazon",
    sale: 49,
    usual: 69,
    link: "https://www.amazon.com/s?k=Kirby+Air+Riders+Nintendo+Switch+2&tag=gamep3-20",
    source: "Tom's Guide, 23 Nov 2026",
    verdict: "new-low",
    evidence: "$20 off and its lowest price ever, per Tom's Guide."
  },
  {
    id: 28,
    name: "Metroid Prime 4: Beyond, Nintendo Switch 2 Edition",
    category: "Gaming",
    store: "Amazon",
    sale: 49,
    usual: 70,
    link: "https://www.amazon.com/s?k=Metroid+Prime+4+Beyond+Nintendo+Switch+2+Edition&tag=gamep3-20",
    source: "9to5Toys, 24 Nov 2026",
    verdict: "new-low",
    evidence: "$21 off the new release. Walmart had it at $50.99 before the cut, so $49 is the week's floor."
  },
  {
    id: 29,
    name: "Super Mario Party Jamboree, Switch 2 Edition + Jamboree TV",
    category: "Gaming",
    store: "Amazon",
    sale: 59,
    usual: 79,
    link: "https://www.amazon.com/s?k=Super+Mario+Party+Jamboree+Nintendo+Switch+2+Edition+Jamboree+TV&tag=gamep3-20",
    source: "Insider Gaming, 17 Nov 2026",
    verdict: "solid",
    evidence: "$20 off the Switch 2 edition in Nintendo's Black Friday week."
  },
  {
    id: 30,
    name: "Super Mario Galaxy + Super Mario Galaxy 2 (Nintendo Switch)",
    category: "Gaming",
    store: "Amazon",
    sale: 49.99,
    usual: 69,
    link: "https://www.amazon.com/s?k=Super+Mario+Galaxy+Super+Mario+Galaxy+2+Nintendo+Switch&tag=gamep3-20",
    source: "Insider Gaming, 17 Nov 2026",
    verdict: "solid",
    evidence: "$19 off the two-game collection in Nintendo's $20-off week."
  },
  {
    id: 31,
    name: "DualSense Edge Wireless Controller (PS5)",
    category: "Gaming",
    store: "Amazon",
    sale: 170,
    usual: 200,
    link: "https://www.amazon.com/s?k=DualSense+Edge&tag=beebulletin-20",
    source: "9to5Toys, 22 Nov 2026",
    verdict: "routine",
    evidence: "$30 off (15%) — the standard Black Friday controller cut, not a record."
  },
  {
    id: 32,
    name: "PlayStation PULSE Elite Wireless Headset",
    category: "Gaming",
    store: "Amazon",
    sale: 110,
    usual: 150,
    link: "https://www.amazon.com/s?k=PlayStation+PULSE+Elite&tag=beebulletin-20",
    source: "9to5Toys, 22 Nov 2026",
    verdict: "solid",
    evidence: "$40 off (27%) the flagship PlayStation headset."
  },
  {
    id: 33,
    name: "Samsung Galaxy S26 FE 128GB (Unlocked)",
    category: "Phones",
    store: "Best Buy",
    sale: 499.99,
    usual: 699.99,
    link: "https://corporate.bestbuy.com/2026/black-friday-sale-deals/",
    source: "Best Buy Black Friday release, 17 Nov 2026",
    verdict: "solid",
    evidence: "$200 off the new Fan Edition phone in Best Buy's announced sale."
  },
  {
    id: 34,
    name: "KitchenAid Deluxe 4.5-Quart Tilt-Head Stand Mixer",
    category: "Kitchen",
    store: "Walmart",
    sale: 279,
    usual: 449.99,
    link: "https://www.walmart.com/ip/5152138331",
    source: "koupon.ai Walmart deals, updated 23 Nov 2026",
    verdict: "strong",
    evidence: "$171 off (38%) the classic tilt-head mixer, rated 4.7 stars by 9,000+ shoppers."
  },
  {
    id: 35,
    name: "KitchenAid Artisan 5-Quart Tilt-Head Stand Mixer",
    category: "Kitchen",
    store: "Walmart",
    sale: 418.99,
    usual: 467.97,
    link: "https://www.walmart.com/ip/754109464",
    source: "koupon.ai Walmart deals, updated 23 Nov 2026",
    verdict: "routine",
    evidence: "Only $49 off a $468 mixer — a routine cut. The Deluxe above is the better mixer deal this week."
  },
  {
    id: 36,
    name: "Ninja 4-Quart 3-in-1 Air Fryer",
    category: "Kitchen",
    store: "Walmart",
    sale: 59,
    usual: 79,
    link: "https://www.walmart.com/ip/5226743170",
    source: "koupon.ai Walmart deals, updated 23 Nov 2026",
    verdict: "solid",
    evidence: "$20 off (25%) a 4-quart air fryer with 12,000+ reviews."
  },
  {
    id: 37,
    name: "Dyson V15 Detect Pro Cordless Vacuum",
    category: "Home & Cleaning",
    store: "Walmart",
    sale: 549.99,
    usual: 849.95,
    link: "https://www.walmart.com/ip/5093412577",
    source: "koupon.ai Walmart deals, updated 23 Nov 2026",
    verdict: "strong",
    evidence: "$300 off Dyson's laser-detect flagship — the biggest dollar drop on this page."
  },
  {
    id: 38,
    name: "BISSELL Rotating Steam Mop",
    category: "Home & Cleaning",
    store: "Walmart",
    sale: 139.99,
    usual: 249.99,
    link: "https://www.walmart.com/ip/6021117102",
    source: "koupon.ai Walmart deals, updated 23 Nov 2026",
    verdict: "strong",
    evidence: "$110 off (44%) — the deepest cut in the Walmart roundup we read."
  },
  {
    id: 39,
    name: "Shark PowerDetect Speed Cordless Stick Vacuum",
    category: "Home & Cleaning",
    store: "Best Buy",
    sale: 199.99,
    usual: 499.99,
    link: "https://corporate.bestbuy.com/2026/black-friday-sale-deals/",
    source: "Best Buy Black Friday release, 17 Nov 2026",
    verdict: "new-low",
    evidence: "$300 off (60%) in Best Buy's announced sale — the steepest vacuum cut we found."
  },
  {
    id: 40,
    name: "Insignia Refrigerator (Black Friday Doorbuster)",
    category: "Appliances",
    store: "Best Buy",
    sale: 299.99,
    usual: 749.99,
    link: "https://corporate.bestbuy.com/2026/black-friday-sale-deals/",
    source: "Best Buy Black Friday release, 17 Nov 2026",
    verdict: "strong",
    evidence: "$450 off (60%) in Best Buy's announced sale — the biggest percentage cut among the big appliances."
  }
];

export const CATEGORIES = [
  "TVs",
  "Laptops",
  "Audio",
  "Apple & Wearables",
  "Smart Home",
  "Cameras",
  "Gaming",
  "Phones",
  "Kitchen",
  "Home & Cleaning",
  "Appliances"
];

export const STORES = ["Amazon", "Best Buy", "Costco", "Nintendo", "Walmart"];

export const VERDICT_LABELS = {
  "new-low": "NEW LOW",
  "strong": "STRONG DEAL",
  "solid": "SOLID DEAL",
  "routine": "ROUTINE SALE"
};

export function discountPercent(deal) {
  return Math.round((1 - deal.sale / deal.usual) * 100);
}

export function dollarsSaved(deal) {
  return deal.usual - deal.sale;
}

export function money(n) {
  const parts = n.toFixed(2).split(".");
  parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  return "$" + (parts[1] === "00" ? parts[0] : parts.join("."));
}
