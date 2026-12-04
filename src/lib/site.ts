/**
 * Business details for Dudduel Co., taken from the live site (dudduel.co).
 * Everything that prints an address, phone number or link reads from here.
 */
export const site = {
  name: "Dudduel Co.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.dudduel.co",
  tagline: "Crafted for Power. Worn with Purpose.",
  description:
    "Dudduel Co. is a bespoke tailoring house in T. Nagar, Chennai: bespoke suits, wedding suits, sherwanis, bandhgalas and custom tailoring.",
  founder: "Sruthi Selvaraj",
  /** Search phrases the site as a whole should answer to. Pages add their own. */
  keywords: [
    "Dudduel Co.",
    "bespoke tailoring Chennai",
    "bespoke suits Chennai",
    "custom suits T. Nagar",
    "wedding suits Chennai",
    "sherwani Chennai",
    "bandhgala",
    "tuxedo tailoring",
    "Indo-western wear",
    "made to measure Chennai",
  ],

  phone: "+91 81900 03336",
  phoneHref: "tel:+918190003336",
  whatsapp: "918190003336",
  email: "info@dudduel.co",

  address: {
    street: "No. 5/4, Sir Thyagaraya Road",
    landmark: "Opposite GRT Grand Hotel, T. Nagar",
    city: "Chennai",
    region: "Tamil Nadu",
    postalCode: "600017",
    country: "India",
  },
  geo: { latitude: 13.0407, longitude: 80.2384 },

  hours: {
    days: "Monday to Sunday",
    time: "11:00 AM to 9:00 PM",
    opens: "11:00",
    closes: "21:00",
  },

  instagram: "https://www.instagram.com/dudduel.co/",
  facebook: "https://www.facebook.com/dudduel.co/",
} as const;

const mapQuery = encodeURIComponent(
  "Dudduel Co., Sir Thyagaraya Road, T. Nagar, Chennai 600017",
);

export const mapsLink = `https://www.google.com/maps/search/?api=1&query=${mapQuery}`;
export const mapsEmbed = `https://www.google.com/maps?q=${mapQuery}&z=16&output=embed`;

/** WhatsApp chat with the atelier, with an optional pre-filled message. */
export function whatsappLink(
  message = "Hello Dudduel Co., I would like to book a consultation.",
) {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
}

export const mainNav = [
  { label: "Home", href: "/" },
  { label: "The House", href: "/the-house" },
  { label: "Collections", href: "/collections" },
  { label: "Bespoke Experience", href: "/bespoke-experience" },
  { label: "Fabrics", href: "/fabrics-craftsmanship" },
  { label: "Journal", href: "/journal" },
  { label: "Contact", href: "/contact" },
] as const;

export const collectionNav = [
  { label: "Suits & Blazers", href: "/collections/suits-blazers" },
  { label: "Wedding & Indian Couture", href: "/collections/wedding-indian-couture" },
  { label: "Sherwanis", href: "/collections/wedding-indian-couture#sherwanis" },
  { label: "Bandhgalas", href: "/collections/wedding-indian-couture#bandhgalas" },
  { label: "All Collections", href: "/collections" },
] as const;

/** Pages whose first screen is dark, so the header starts in ivory. */
export const darkHeroRoutes = [
  "/",
  "/collections/suits-blazers",
  "/collections/wedding-indian-couture",
  "/bespoke-experience",
  "/fabrics-craftsmanship",
];
