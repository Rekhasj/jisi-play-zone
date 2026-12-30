import type { SceneKey } from "@/components/Scenes";
import type { ShopArtKey } from "@/components/ShopArt";

// Single place to edit everything on the site: contact details, prices,
// packages, photos and FAQs. Every section reads from this file.

export const BUSINESS = {
  name: "JiSi Play Zone",
  city: "Kuppam",
  address: "First Floor, Sri Krishna Traders Building, Nethaji Rd, beside Bheema Restaurant, Kuppam, Andhra Pradesh 517425",
  phone: "917075662830", // calls and WhatsApp: country code + number, digits only
  phoneDisplay: "+91 70756 62830",
  email: "jisiplayzone@gmail.com",
  mapPin: "12.742548,78.344961", // exact spot of the play zone (lat,lng), for the map on the website
  mapsLink: "https://maps.app.goo.gl/bL9P8qUKbcWVVngG9", // our Google Business Profile on Maps; also in /public/qr-location.svg
  reviewLink: "https://g.page/r/CQOecpqcDqHQEBM/review", // "write a Google review" page
  instagram: "https://www.instagram.com/jisiplayzone/", // the printed QR (/instagram) forwards here, so change it if the username ever changes
};

export const telLink = `tel:+${BUSINESS.phone}`;
export const whatsAppLink = (message: string) =>
  `https://wa.me/${BUSINESS.phone}?text=${encodeURIComponent(message)}`;

// "We are now open" message: first in the moving strip at the top, the first headline of the top banner, and above the opening hours.
// We opened on 30 December 2026. After a few weeks, set `show` to false to take the message off everywhere.
export const NOW_OPEN = {
  show: true,
  strip: "🎉 We are now open in Kuppam! Walk in and play",
  title: "We Are Now Open!",
  text: "We opened on 30 December 2026. Walk in and play, all 7 days!",
  badge: "🎉 We are now open!",
};

// 0 = Sunday ... 6 = Saturday. Times in 24h "HH:MM".
export const OPENING_HOURS: Record<number, { open: string; close: string }> = {
  0: { open: "10:00", close: "20:00" },
  1: { open: "10:00", close: "20:00" },
  2: { open: "10:00", close: "20:00" },
  3: { open: "10:00", close: "20:00" },
  4: { open: "10:00", close: "20:00" },
  5: { open: "10:00", close: "20:00" },
  6: { open: "10:00", close: "20:00" },
};

export const NAV_LINKS = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About Us" },
  { href: "#attractions", label: "Attractions" },
  // { href: "#membership", label: "Membership" }, // hidden for now
  { href: "#pricing", label: "Pricing" },
  { href: "#birthday", label: "Parties" },
  { href: "#shop", label: "Shop" },
  { href: "#gallery", label: "Gallery" },
  // { href: "#testimonials", label: "Testimonials" }, // hidden until after the opening
  { href: "#book", label: "Contact Us" },
];

export const HERO_SLIDES = [
  ...(NOW_OPEN.show ? [{ title: NOW_OPEN.title, text: NOW_OPEN.text }] : []),
  {
    title: "Jump, Slide & Play!",
    text: "Kuppam's own indoor soft play zone for kids aged 1–12.",
  },
  {
    title: "Parties Made Easy",
    text: "Birthdays, baby showers, naming ceremonies, anniversaries & family get-togethers. Kids play while you celebrate!",
  },
  {
    title: "Safe, Clean, Soft & Fun",
    text: "Soft padded play areas made for happy little explorers.",
  },
];

// "Why choose us" cards shown after the top banner. `art` picks a cartoon: sun, rocket, chair or cake.
export const WHY_US = [
  { art: "sun", bg: "bg-sun-soft", title: "Safe & Soft Play", text: "Fully padded play areas, caring staff and CCTV, so you can relax." },
  { art: "rocket", bg: "bg-lilac", title: "Non-Stop Fun", text: "Slides, ball pool, trampoline, foam pit, sandpit plus car, bike & scooty rides!" },
  { art: "chair", bg: "bg-sky-soft", title: "Parents Relax Too", text: "Comfy seating next to the play area, plus a snack corner for treats." },
  { art: "cake", bg: "bg-pink-soft", title: "Parties Made Easy", text: "Party hall, decoration and play for the kids in one booking." },
] as const;

// Under-3 supervision note shown below the attraction cards.
export const ATTRACTION_NOTE = "Kids under 3 years must be accompanied by a parent or guardian at all times.";

export const ATTRACTIONS: {
  emoji: string;
  name: string;
  text: string;
  scene: SceneKey; // cartoon shown on the card
}[] = [
  { emoji: "🔵", name: "Ball Pool", text: "Dive into thousands of colourful soft balls.", scene: "ballpit" },
  { emoji: "🛝", name: "Giant Slides", text: "Twisty and wave slides into the ball pit.", scene: "slide" },
  { emoji: "🤸", name: "Trampoline", text: "Bounce high in a fully netted trampoline.", scene: "trampoline" },
  { emoji: "🧗", name: "Soft Climbing", text: "Padded climbing wall and rope nets.", scene: "climb" },
  { emoji: "🏖️", name: "Sandpit", text: "Scoop, pour and dig in natural ragi grains with buckets & spades.", scene: "sandpit" },
  { emoji: "🌀", name: "Spiral Slide", text: "Twist and whoosh down the big spiral slide.", scene: "tunnel" },
  { emoji: "🟨", name: "Foam Pit", text: "Jump into a pit full of soft foam cubes.", scene: "foampit" },
  { emoji: "🌉", name: "Bridges & Tunnel", text: "Cross the V-bridge and suspension bridge, then crawl through the tunnel.", scene: "bridge" },
  { emoji: "🎠", name: "Swings", text: "Swing high and feel the breeze with your friends.", scene: "swing" },
  { emoji: "🥊", name: "Punching Bags", text: "Punch, push and burn off all that energy on soft hanging bags.", scene: "punchingbag" },
  { emoji: "🐛", name: "Caterpillar", text: "Climb and play on our big, friendly caterpillar.", scene: "caterpillar" },
  // Role Play is hidden for now: remove the "//" below to show it on the website again.
  // { emoji: "🍳", name: "Role Play: Kitchen & Hospital", text: "Cook pretend meals and play doctor in our mini kitchen and hospital.", scene: "roleplay" },
  { emoji: "🚌", name: "School & Group Trips", text: "Bring your class for a fun, safe morning of play. Special group prices for schools.", scene: "schooltrip" },
];

// Play time prices (per child, per session).
export const PRICING = {
  session: "1 hour", // change this if your session length is different
  // Rides are not in the ticket: sold separately, any mix of the ride types.
  rides: { price: 50, rounds: 2, types: "Car, bike or scooty" },
  tickets: [
    { id: "weekday", days: "Mon – Fri", price: 200, art: "slide" },
    { id: "weekend", days: "Sat & Sun", price: 300, art: "trampoline" },
  ],
  notes: [
    { icon: "🧦", text: "Socks are compulsory — bring your own or buy them at the counter" },
    { icon: "👶", text: "Kids under 3 must wear a diaper. Diapers available at the counter" },
    { icon: "🏷️", text: "Toddlers (1–3 yrs) get 20% off on weekdays" },
  ],
};

// Memberships — valid any day (Mon–Sun). The site shows only the member price
// (per hour, or per day for the Daily Play Pass).
// `hours: null` = Daily Play Pass: 1 visit a day, 1 hour, for one child, 30 days.
export type Membership = {
  name: string;
  hours: number | null;
  validity: string;
  price: number;
  art: "rocket" | "trophy" | "sun"; // cartoon at the top of the card
  tone: "brand" | "navy" | "coral"; // accent colour of the card
  popular?: boolean;
  hidden?: boolean; // true = kept here but not shown anywhere (set to false to bring it back)
  perks: string[];
};
const ALL_MEMBERSHIPS: Membership[] = [
  {
    name: "Starter Pass",
    hours: 5,
    validity: "3 months",
    price: 1000,
    art: "sun",
    tone: "coral",
    perks: ["Use your hours any day, Mon – Sun", "Free socks on first visit"],
  },
  {
    name: "Fun Pass",
    hours: 10,
    validity: "6 months",
    price: 2000,
    art: "rocket",
    tone: "brand",
    perks: ["Use your hours any day, Mon – Sun", "Free socks on first visit"],
  },
  {
    name: "Super Pass",
    hours: 15,
    validity: "1 year",
    price: 2500,
    art: "trophy",
    tone: "navy",
    popular: true,
    perks: ["Use your hours any day, Mon – Sun", "Free socks on first visit"],
  },
  {
    name: "Daily Play Pass",
    hours: null,
    validity: "1 month",
    price: 3000,
    art: "sun",
    tone: "coral",
    hidden: true, // paused for now; may come back later
    perks: ["1 visit every day, 1 hour each", "For one child only (not shareable)", "Free socks on first visit"],
  },
];
export const MEMBERSHIPS = ALL_MEMBERSHIPS.filter((m) => !m.hidden);

export const MEMBERSHIP_NOTES = [
  "Every pass: use your hours any day, Monday to Sunday",
  "Free socks on your first visit with every plan",
  "Show your membership card or registered number at the counter",
  "Unused hours expire after the validity period",
];

// Party options (birthdays, baby showers, naming ceremonies, family get-togethers): two simple choices, plus add-ons.
export type BirthdayOption = {
  name: string;
  price: number | null; // null = price shared on enquiry
  tag: string;
  included: string[];
  excluded: string[];
};
export const BIRTHDAY_OPTIONS: BirthdayOption[] = [
  {
    name: "Basic Package",
    price: 1999,
    tag: "🎉 Budget party",
    included: [
      "Party hall for 2 hours with basic decoration",
      "1 free play pass (2 hours) for the birthday child or any one kid (1–12 yrs)",
      "Up to 20 guests in total (kids + adults)",
    ],
    excluded: ["Play zone for guests (normal ticket price)", "Cake, snacks & return gifts (add-ons below)"],
  },
  {
    name: "Full Play Area",
    price: null,
    tag: "🏰 Whole play zone",
    included: [
      "The full play area booked just for your party",
      "Party hall with decoration",
      "All your little guests play together",
      "20 to 40 guests in total (kids + adults)",
    ],
    excluded: ["Cake, snacks & return gifts (add-ons below)"],
  },
];
// The cheapest option, used for "from just ₹1,999" labels.
export const PARTY_AREA_OFFER = BIRTHDAY_OPTIONS[0] as BirthdayOption & { price: number };

// Green birthdays: every birthday child gets a plant to grow, for the environment (inspired by Andhra Pradesh's Vanam-Manam drive;
// our own effort, not an official government programme, so keep the word "inspired").
// Shown as a card in the Parties section and a line in the moving strip at the top. Set `show` to false to take both off the website.
export const GREEN_BIRTHDAY = {
  show: true,
  tag: "🌍 Green birthdays",
  title: "One birthday, one plant, for a greener Andhra!",
  text: "Every child who celebrates a birthday at JiSi gets a plant to take home, water and grow. It is our small step for the environment, inspired by Andhra Pradesh's Vanam-Manam tree planting drive.",
  strip: "🌱 One birthday, one plant: celebrate at JiSi for a greener Andhra!",
};

// Add-ons for any party. Prices are shared on enquiry.
export const BIRTHDAY_ADDONS = [
  { icon: "🎈", name: "Theme decoration", detail: "Balloon arch, theme backdrop, baby shower or naming ceremony decor" },
  { icon: "🎂", name: "Cake", detail: "Price per kg · choose your flavour" },
  { icon: "🍟", name: "Snacks", detail: "For kids & guests" },
  { icon: "🧃", name: "Juice & drinks", detail: "For kids & guests" },
  { icon: "🎁", name: "Return gifts", detail: "For every little guest" },
  { icon: "🎊", name: "Party poppers", detail: "For the cake moment" },
  { icon: "🔢", name: "Birthday number", detail: "Number candle or balloon" },
  { icon: "🔠", name: "Name letters", detail: "Any name or word in big CAPITAL letters" },
  { icon: "🎟️", name: "Play passes", detail: "For little guests in the play zone" },
  { icon: "⏰", name: "Extra hour", detail: "More time in the party hall" },
];

export const BIRTHDAY_POLICY = [
  "Basic Package: up to 20 guests · Full Play Area: 20 to 40 guests (kids + adults in total)",
  "Pay 50% advance to block the date and time slot for your celebration; balance on the party day",
  "Advance is not refundable, but you can move the date once or pass the booking to family or friends (tell us on WhatsApp)",
  "Cake, snacks and other add-ons are quoted separately — message or call us",
];

// Shop at the counter: toys, books, stationery, gifts and snacks.
export const SHOP_ITEMS: { name: string; text: string; art: ShopArtKey; bg: string }[] = [
  { name: "Toys", text: "Soft toys, puzzles & fun little games", art: "teddy", bg: "bg-sun-soft" },
  { name: "Books", text: "Story, colouring & activity books", art: "books", bg: "bg-sky-soft" },
  { name: "Stationery", text: "Pens, pencils, colours & more", art: "stationery", bg: "bg-pink-soft" },
  { name: "Birthday gifts", text: "Lovely gifts for the birthday child", art: "gift", bg: "bg-lilac" },
  { name: "Return gifts", text: "Gift bags for every little guest", art: "returnGifts", bg: "bg-pink-soft" },
  { name: "Party supplies", text: "Balloons, caps, poppers & candles", art: "party", bg: "bg-sun-soft" },
  { name: "Snacks", text: "Tasty treats at our snack corner", art: "snacks", bg: "bg-lilac" },
  { name: "Kids socks", text: "Socks are compulsory for kids in the play area", art: "socks", bg: "bg-sky-soft" },
];

// Gallery tiles (cartoon scenes).
export type GalleryItem = { alt: string; scene: SceneKey; accent?: string };
export const GALLERY: GalleryItem[] = [
  { scene: "party", accent: "var(--color-grape)", alt: "Parties and celebrations" },
  { scene: "ballpit", alt: "Ball pool fun" },
  { scene: "trampoline", alt: "Trampoline jumps" },
  { scene: "balloons", accent: "var(--color-sky)", alt: "Balloon setup" },
  { scene: "climb", alt: "Soft climbing" },
  { scene: "sandpit", alt: "Sandpit fun" },
]

export const TESTIMONIALS = [
  { name: "Lakshmi P.", text: "My son didn't want to go home! The staff are so caring.", rating: 5 },
  { name: "Ravi Kumar", text: "Celebrated my daughter's 5th birthday here. Decoration was beautiful and kids enjoyed a lot.", rating: 5 },
  { name: "Sowmya R.", text: "Finally a safe indoor play area in Kuppam. The ball pool is perfect for my 2-year-old.", rating: 5 },
  { name: "Mohammed A.", text: "Good pricing and very friendly. The monthly card is worth it.", rating: 4 },
];

export const FAQS: { q: string; a: string }[] = [
  { q: "What age group is the play zone for?", a: "Children aged 1 to 12 years. Kids under 3 must wear a diaper and be accompanied by a parent or guardian." },
  { q: "Are socks compulsory?", a: "Yes, socks are compulsory for kids inside the play area, for hygiene and safety. Bring your own or buy them at the counter." },
  { q: "Can we bring outside food?", a: "Outside food is not allowed. Snacks are available at our snack corner, outside the play area. For parties, you may bring your own cake, or order one in advance at our counter when you book." },
  { q: "Can I book the party hall for a baby shower, naming ceremony or a family function?", a: "Yes! The party hall is for every celebration: birthdays, baby showers, naming ceremonies, anniversaries, family get-togethers and more. The kids can enjoy the play zone while you celebrate." },
  { q: "How do I book a party?", a: "Fill the booking form or WhatsApp us. A 50% advance confirms your date and time." },
  {
    q: "Do I need to book play time in advance?",
    a: "No, we are now open! Just walk in and play any day during our opening hours. You can visit the shop without booking too. Only parties and school or group trips need to be booked in advance.",
  },
];

export const RULES = [
  "Socks compulsory",
  "Diapers compulsory for kids under 3",
  "No shoes in play area",
  "Adult supervision for kids under 3",
  "No food or drinks inside play area",
  "No pushing or rough play",
  "Kids who are unwell, please visit another day",
];
