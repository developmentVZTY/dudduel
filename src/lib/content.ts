import type { ImageKey } from "./images.generated";

/**
 * Editorial content shared between pages. Facts (services, process, reviews,
 * the founder's note, FAQs) come from the live Dudduel Co. site.
 */

/* ---------------------------------------------------------------- Craft */

export const craftPillars = [
  {
    title: "Precision cut",
    text: "Every pattern is drafted by hand, so your garment fits like a second skin.",
  },
  {
    title: "Finest materials",
    text: "Italian wools, Indian silks and rare cottons, sourced from heritage mills.",
  },
  {
    title: "Artisan finish",
    text: "Hand-stitched buttonholes, hand-rolled lapels, invisible finishing. The details that define.",
  },
  {
    title: "Timeless design",
    text: "Silhouettes that transcend seasons, made to be worn for decades, not trends.",
  },
] as const;

/* -------------------------------------------------------------- Bespoke */

export type BespokeStep = {
  number: string;
  title: string;
  summary: string;
  detail: string;
  image: ImageKey;
  alt: string;
  position?: string;
};

export const bespokeSteps: BespokeStep[] = [
  {
    number: "01",
    title: "Consultation",
    summary: "Understanding your style, the occasion and what you need.",
    detail:
      "We begin by listening. Tell us about the occasion, how you like to dress and what the garment has to do for you. Meet us at the atelier, at your home, or by video call.",
    image: "ivoryGarden02",
    alt: "A client in an ivory bandhgala jacket fastening the front button",
    position: "50% 30%",
  },
  {
    number: "02",
    title: "Fabric selection",
    summary: "Choosing cloth, colour, texture and finish.",
    detail:
      "Choose from over a thousand premium cloths. Then the colours, textures, linings and buttons that will finish them. We guide; you decide.",
    image: "champagneDetail01",
    alt: "Close view of champagne jacquard beneath a coral necklace",
  },
  {
    number: "03",
    title: "Measurement",
    summary: "Precision measurements by experienced master tailors.",
    detail:
      "More than thirty precise measurements are taken by our master tailors. Posture, shoulder line and the way you stand are recorded alongside the numbers.",
    image: "nehruDetail02",
    alt: "Folded arms in a brocade half-jacket, showing the fit through the chest and sleeve",
  },
  {
    number: "04",
    title: "Pattern development",
    summary: "A garment drawn around your proportions.",
    detail:
      "Your pattern is drafted by hand, built around your proportions alone. It is the blueprint every later stage answers to.",
    image: "navyDetail",
    alt: "The embroidered collar and placket of a navy bandhgala",
  },
  {
    number: "05",
    title: "Fittings",
    summary: "Refining the silhouette until the fit is right.",
    detail:
      "A first fitting to review the construction and make adjustments. A final fitting to perfect every detail before the finishing touches.",
    image: "ivoryDetail02",
    alt: "An ivory jacquard jacket being adjusted at the front, a jewelled brooch on the lapel",
    position: "50% 40%",
  },
  {
    number: "06",
    title: "Final craftsmanship",
    summary: "Finishing, detailing, inspection and delivery.",
    detail:
      "Finishing, detailing and a last inspection before delivery. Your garment leaves the atelier ready to command any room.",
    image: "roseDetail02",
    alt: "A folded pocket square in a rose embroidered sherwani",
  },
];

export const bespokeIncludes = [
  "Personal consultation with a master tailor",
  "Over 1000 premium fabrics to choose from",
  "Fitting sessions for a perfect fit",
  "Custom linings, buttons and monogramming",
  "Alterations and care",
  "Home or atelier appointments",
] as const;

export const faqs = [
  {
    q: "What makes Dudduel Co. bespoke suits unique?",
    a: "Each suit is individually crafted in Chennai using the world’s finest fabrics, tailored to your exact measurements and style preferences.",
  },
  {
    q: "How long does the bespoke process take?",
    a: "Typically 3 days to 4 weeks from first consultation to final fitting, depending on fabric selection and customisations.",
  },
  {
    q: "Can I book a virtual consultation?",
    a: "Yes. We offer both in-person and virtual consultations for your convenience.",
  },
  {
    q: "How should I care for and store a premium wool suit?",
    a: "Brush your suit gently after each wear to remove dust. Hang it on a wide, shaped wooden hanger to maintain the shoulder structure. Store it in a breathable garment bag, away from direct sunlight and humidity. Allow your suit to rest between wears, and avoid frequent dry cleaning: spot clean when possible. Use cedar blocks or lavender sachets to deter moths.",
  },
] as const;

/* -------------------------------------------------------------- Reviews */

/** Client reviews as published on dudduel.co. Wording is unchanged. */
export const reviews = [
  {
    name: "Kala Baskar",
    text: "Loved the unique styles and friendly staff. Their tailor work is precise, neat, and truly professional.",
  },
  {
    name: "Selvaganesh Subramanian",
    text: "Just visited the new suits store and I'm impressed! The collection is amazing, and the staff are so helpful. Can't wait to shop again!",
  },
  {
    name: "Nivya Thomas",
    text: "Amazing fabric collection and great ambience. Must visit—highly recommended!",
  },
  {
    name: "Panjamoorthi Krishnan",
    text: "Just got my first suit from the new store, and I'm in love! Perfect for weddings, parties, or just a night out. Can't wait to show it off!",
  },
  {
    name: "Priya",
    text: "I had a good experience, and they suggested customized colour choices. Everything was great.",
  },
  {
    name: "Prathap B.",
    text: "Great dress collection with excellent custom tailoring support. Loved the perfect fitting and friendly service!",
  },
] as const;

/* ---------------------------------------------------------- Collections */

export type Collection = {
  id: string;
  title: string;
  line: string;
  text: string;
  image: ImageKey;
  alt: string;
  position?: string;
  href: string;
  cta: string;
};

export const collections: Collection[] = [
  {
    id: "classic-suits",
    title: "Classic Suits",
    line: "The foundation of power",
    text: "The two-piece, perfected. A jacket and trousers cut for business and for the evenings that matter.",
    image: "suitsSteps",
    alt: "Seven men in tailored suits of brown, tan, sage, ivory and navy gathered on the steps of a shuttered shopfront",
    position: "50% 100%",
    href: "/collections/suits-blazers#business-suits",
    cta: "Explore classic suits",
  },
  {
    id: "bespoke-suits",
    title: "Bespoke Suits",
    line: "One pattern, one wearer",
    text: "Drafted by hand from more than thirty measurements, and built around you alone.",
    image: "suitGreyMaroon",
    alt: "A man in a light grey single-breasted suit with a maroon tie and glasses, one hand in his pocket",
    position: "50% 40%",
    href: "/bespoke-experience",
    cta: "Explore the bespoke experience",
  },
  {
    id: "blazers",
    title: "Blazers",
    line: "Between formal and free",
    text: "Versatile and unmistakably tailored, for the occasions that sit just short of a suit.",
    image: "blazerRouge01",
    alt: "A man in a red double-breasted blazer and black trousers leaning on a vintage convertible",
    position: "50% 35%",
    href: "/collections/suits-blazers#formal-blazers",
    cta: "Explore blazers",
  },
  {
    id: "wedding",
    title: "Wedding Collection",
    line: "For the day everyone remembers",
    text: "For the wedding party: suits, sherwanis and ensembles composed as one.",
    image: "groomsTrio",
    alt: "Three men in ivory and blush wedding ensembles with silk safas standing in a courtyard",
    position: "50% 40%",
    href: "/collections/wedding-indian-couture",
    cta: "Explore the wedding collection",
  },
  {
    id: "sherwanis",
    title: "Sherwanis",
    line: "Regal by tradition",
    text: "The long coat for weddings and celebrations, in brocades and tonal embroidery.",
    image: "champagne06",
    alt: "A groom in a champagne brocade sherwani with a draped stole beneath a crystal chandelier",
    position: "50% 45%",
    href: "/collections/wedding-indian-couture#sherwanis",
    cta: "Explore sherwanis",
  },
  {
    id: "bandhgalas",
    title: "Bandhgalas",
    line: "Sharp and elegant",
    text: "The Nehru-collared jacket, equally at home at a reception or a formal dinner.",
    image: "navy03",
    alt: "A man in a navy bandhgala with an embroidered collar and pleated drape on garden steps",
    position: "50% 35%",
    href: "/collections/wedding-indian-couture#bandhgalas",
    cta: "Explore bandhgalas",
  },
  {
    id: "formal-wear",
    title: "Formal Wear",
    line: "Black tie and after dark",
    text: "Tuxedos and three-piece suits for galas, receptions and wedding evenings.",
    image: "tuxedoBeaded",
    alt: "A black tuxedo with a beaded shawl lapel and matching bow tie, shown on a tailor's form",
    position: "50% 0%",
    href: "/collections/suits-blazers#tuxedos",
    cta: "Explore formal wear",
  },
  {
    id: "shirts-trousers",
    title: "Shirts and Trousers",
    line: "Refined foundations",
    text: "The foundations of the wardrobe, cut with the same care as the jacket worn above them.",
    image: "blazerRouge03",
    alt: "A man in a burgundy shirt, red blazer and black trousers reclining in a vintage convertible",
    position: "50% 0%",
    href: "/contact?collection=Shirts%20and%20Trousers#appointment",
    cta: "Enquire about shirts and trousers",
  },
  {
    id: "premium-essentials",
    title: "Premium Essentials",
    line: "The finishing pieces",
    text: "Accessories and finishing pieces that complete the Dudduel Co. wardrobe.",
    image: "ivoryDetail03",
    alt: "A jewelled horse brooch pinned to the lapel of an ivory jacquard jacket",
    position: "50% 60%",
    href: "/contact?collection=Premium%20Essentials#appointment",
    cta: "Enquire about essentials",
  },
];

/** Options for the appointment form. */
export const collectionOptions = [
  ...collections.map((c) => c.title),
  "Not sure yet",
] as const;

export const occasionOptions = [
  "My wedding",
  "A family wedding",
  "Reception or engagement",
  "Business and office",
  "Black tie or gala",
  "Festive occasion",
  "Everyday wardrobe",
  "Something else",
] as const;
