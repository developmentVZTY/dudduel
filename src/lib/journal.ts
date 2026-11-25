import type { ImageKey } from "./images.generated";

export const journalCategories = [
  { id: "gentleman", label: "The Modern Gentleman" },
  { id: "formal", label: "Business & Formal" },
  { id: "wedding", label: "Wedding" },
  { id: "indian", label: "Indian Couture" },
  { id: "craft", label: "Cloth & Craft" },
] as const;

export type JournalCategory = (typeof journalCategories)[number]["id"];

export type JournalEntry = {
  image: ImageKey;
  category: JournalCategory;
  caption: string;
  alt: string;
  position?: string;
};

/** The lookbook, in running order. */
export const journal: JournalEntry[] = [
  { image: "suitNoir01", category: "formal", caption: "The black two-piece, mid-knot", alt: "A man in a black suit knotting his tie, in black and white", position: "50% 20%" },
  { image: "champagne01", category: "wedding", caption: "Champagne brocade sherwani, crystal overhead", alt: "A groom in a champagne brocade sherwani and draped stole beneath a chandelier" },
  { image: "blazerRouge01", category: "gentleman", caption: "Red blazer, vintage convertible", alt: "A man in a red double-breasted blazer leaning on a vintage convertible" },
  { image: "navyPortrait", category: "indian", caption: "Navy bandhgala, embroidered collar", alt: "A man in a navy bandhgala with a silver-embroidered collar, looking to one side", position: "50% 25%" },
  { image: "champagneDetail01", category: "craft", caption: "Silk brocade and coral", alt: "Champagne silk brocade in close view beneath strands of coral" },
  { image: "groomsWalk02", category: "wedding", caption: "The groom's party, arriving", alt: "Four men in navy, ivory and white wedding ensembles walking down mansion steps" },
  { image: "suitsStreet01", category: "formal", caption: "Seven suits, one street", alt: "Seven men in cream, sage, navy and grey suits crossing a street", position: "50% 65%" },
  { image: "emerald02", category: "indian", caption: "Emerald Indo-western, in stride", alt: "A man in an emerald printed long jacket walking past a carved stone doorway" },
  { image: "stage03", category: "gentleman", caption: "Navy double-breasted, live", alt: "A performer in a navy double-breasted suit and sunglasses singing into a microphone under blue light", position: "40% 40%" },
  { image: "rose02", category: "wedding", caption: "Rose sherwani on the balcony", alt: "A groom in a rose embroidered sherwani and ivory safa on a marble balcony" },
  { image: "nehruDetail01", category: "craft", caption: "Damask brocade, by hand", alt: "A hand resting on a pale blue brocade half-jacket" },
  { image: "suitNoir02", category: "gentleman", caption: "The black suit, off duty", alt: "A man in a black suit laughing, photographed in black and white", position: "50% 25%" },
  { image: "ivoryPortrait", category: "indian", caption: "Ivory jacquard bandhgala", alt: "A man in an ivory jacquard bandhgala with a jewelled brooch, seated", position: "35% 30%" },
  { image: "groomsTrio", category: "wedding", caption: "Three ivories, one palette", alt: "Three men in ivory and blush wedding ensembles with silk safas in a courtyard" },
  { image: "suitDbIvory", category: "formal", caption: "Ivory double-breasted, on time", alt: "A man in an ivory double-breasted suit checking his watch, briefcase in hand", position: "50% 30%" },
  { image: "roseDetail02", category: "craft", caption: "Pocket square, rose embroidery", alt: "A folded pocket square in a rose embroidered sherwani" },
  { image: "nehru02", category: "indian", caption: "Brocade half-jacket, seated", alt: "A man in a pale blue brocade half-jacket seated before a marble staircase" },
  { image: "blazerRouge02", category: "gentleman", caption: "Burgundy on red", alt: "A man in a red blazer and burgundy shirt seated in a vintage convertible" },
  { image: "pearl03", category: "wedding", caption: "White sherwani, emerald at the collar", alt: "A groom in a white embroidered sherwani and ivory safa looking to one side" },
  { image: "navy01", category: "indian", caption: "Navy bandhgala by the water", alt: "A man in a navy bandhgala with embroidered cuffs standing in profile beside a pool" },
  { image: "suitNoir03", category: "formal", caption: "All black, after dark", alt: "A man in an all-black suit and sunglasses in a dark studio", position: "50% 30%" },
  { image: "grooms02", category: "wedding", caption: "Safas, in conversation", alt: "Three men in ivory safas and embroidered sherwanis seen in profile" },
  { image: "navyDetail", category: "craft", caption: "Collar work and worked buttons", alt: "The embroidered collar and metal buttons of a navy bandhgala" },
  { image: "emeraldCol01", category: "indian", caption: "Among the columns", alt: "A lone figure in an emerald ensemble between tall granite columns" },
  { image: "stage01", category: "gentleman", caption: "Under the rig", alt: "A performer in a navy double-breasted suit on stage beneath a lighting truss" },
  { image: "champagne05", category: "wedding", caption: "The stole, held", alt: "A groom in a champagne sherwani with one hand at his stole", position: "50% 20%" },
  { image: "ivoryGarden02", category: "indian", caption: "Ivory bandhgala in the garden", alt: "A man in an ivory bandhgala smiling as he fastens the front button", position: "50% 25%" },
  { image: "suitsStreet02", category: "formal", caption: "Crossing in formation", alt: "A group of men in tailored suits walking across a street", position: "50% 70%" },
  { image: "pearlDetail01", category: "craft", caption: "Emerald beads on white embroidery", alt: "An emerald bead necklace with a gold pendant on white embroidered cloth" },
  { image: "groomsDoor", category: "wedding", caption: "At the threshold", alt: "Three men in ivory wedding ensembles standing before tall wooden doors" },
  { image: "noirShirt", category: "gentleman", caption: "Black on black", alt: "A man in a black shirt and trousers with arms raised, in black and white", position: "50% 30%" },
  { image: "floral04", category: "wedding", caption: "Ivory florals through the leaves", alt: "A groom in an ivory floral sherwani and safa seen through frangipani leaves" },
  { image: "emerald05", category: "indian", caption: "Emerald print against glass", alt: "A man in an emerald printed long jacket leaning against a glass wall" },
  { image: "ivoryDetail02", category: "craft", caption: "Brooch on ivory jacquard", alt: "A jewelled brooch on an ivory jacquard jacket worn open over a white shirt", position: "50% 60%" },
  { image: "suitNoir04", category: "formal", caption: "Cuffs, last", alt: "A man in a black suit and aviator sunglasses adjusting his cuff", position: "40% 30%" },
  { image: "groomsTrioRose", category: "wedding", caption: "Rose, blush and pearl", alt: "Three men in rose and ivory sherwanis with safas standing before a hedge" },
  { image: "nehru01", category: "indian", caption: "Half-jacket on the stairs", alt: "A man in a pale blue brocade half-jacket and ivory kurta leaning on a staircase rail" },
  { image: "stage02", category: "gentleman", caption: "Bottle green, mid-verse", alt: "A performer in a dark green double-breasted suit singing on stage", position: "50% 35%" },
  { image: "champagne04", category: "wedding", caption: "Descending", alt: "A groom in a champagne sherwani on a curving staircase seen through a wrought-iron rail" },
  { image: "champagneDetail02", category: "craft", caption: "Brocade, pendant, hands", alt: "Hands clasped over a champagne brocade sherwani beneath a coral and gold pendant" },
  { image: "navy03", category: "indian", caption: "Navy on the garden steps", alt: "A man in a navy bandhgala with a pleated drape on garden steps" },
  { image: "blazerRouge03", category: "gentleman", caption: "Top down", alt: "A man in a red blazer laughing as he reclines in a vintage convertible", position: "60% 50%" },
  { image: "groomsClose01", category: "wedding", caption: "Sunglasses with a safa", alt: "A groom in sunglasses, a rose sherwani and turquoise necklace between two groomsmen" },
  { image: "roseDetail03", category: "craft", caption: "Tonal embroidery, rose", alt: "Clasped hands against a rose sherwani dense with tonal embroidery" },
  { image: "ivoryGarden01", category: "indian", caption: "Ivory suit, frangipani", alt: "A man in an ivory suit on garden steps beside flowering frangipani" },
  { image: "pearl04", category: "wedding", caption: "Before the doors open", alt: "A groom in a white sherwani standing square before tall wooden doors" },
  { image: "pearlDetail03", category: "craft", caption: "White on white", alt: "Ivory cloth with white-on-white embroidery beneath an emerald necklace", position: "60% 70%" },
  { image: "groomsWalk04", category: "wedding", caption: "Out into the day", alt: "A groom's party in navy and ivory walking out of a mansion entrance" },
];
