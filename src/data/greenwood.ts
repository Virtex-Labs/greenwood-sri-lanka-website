export interface SanctuaryItem {
  id: string;
  index: string;
  region: string;
  coords: string;
  name: string;
  tagline: string;
  description: string;
  image: string;
  secondaryImage: string;
  imagePosition?: string;
  elevation: string;
  suites: string;
  highlights: string[];
}

export interface EthosPillar {
  id: string;
  step: string;
  eyebrow: string;
  title: string;
  description: string;
  image: string;
  caption: string;
  coords: string;
}

export interface CraftFrame {
  id: string;
  category: string;
  title: string;
  detail: string;
  image: string;
  speed: number;
  aspect: string;
  imageClass?: string;
}

export const BRAND = {
  name: "Greenwood",
  subname: "Sri Lanka",
  logo: "/images/logo.png",
  coordinates: "7.8731° N, 80.7718° E",
  heroImage: "/images/elephants%20in%20the%20wild.jpg",
  ctaBackdrop: "/images/elephants%20BnW.jpg",
};

export const ETHOS_PILLARS: EthosPillar[] = [
  {
    id: "wilderness",
    step: "01",
    eyebrow: "Wilderness Corridors",
    title: "Built beside ancient elephant trails, never across them.",
    description:
      "Every Greenwood retreat is sited along natural watersheds and dry-zone forest edges, framing wild Ceylon life with zero visual intrusion.",
    image: "/images/elephants%20BnW.jpg",
    caption: "Morning herd crossing near Udawalawe reservoir",
    coords: "6.4388° N, 80.8886° E",
  },
  {
    id: "craft",
    step: "02",
    eyebrow: "Tactile Architecture",
    title: "Reclaimed timber, cool plaster, and sunlit verandas.",
    description:
      "Local carpenters join hand-finished teak shutters and breezy walkways that blur the boundary between indoor stillness and tropical canopy.",
    image: "/images/bedroom.jpg",
    caption: "Private timber chalet & canopy deck",
    coords: "6.4412° N, 80.8904° E",
  },
  {
    id: "heritage",
    step: "03",
    eyebrow: "Island Continuity",
    title: "One quiet thread from dry-zone monoliths to southern surf.",
    description:
      "Seamless overland journeys connect wildlife sanctuaries, misty highland estates, and historic citadels under a single curated standard.",
    image: "/images/sigiriya.webp",
    caption: "Fifth-century rock fortress rising above morning mist",
    coords: "7.9570° N, 80.7603° E",
  },
];

export const SANCTUARIES: SanctuaryItem[] = [
  {
    id: "udawalawe",
    index: "01",
    region: "Southern Wilderness",
    coords: "6.4388° N, 80.8886° E",
    name: "Greenwood Udawalawe",
    tagline: "Private safari pavilions at the edge of the elephant reserve.",
    description:
      "Whitewashed garden bungalows set beside a palm-fringed courtyard pool, offering dawn jeep departures into Udawalawe's grasslands.",
    image: "/images/pool.jpg",
    secondaryImage: "/images/bedroom.jpg",
    elevation: "110 m",
    suites: "12 Chalets",
    highlights: [
      "Private dawn & dusk wildlife drives",
      "Palm-shaded lap pool & courtyard",
      "Teak veranda suites overlooking bushland",
    ],
  },
  {
    id: "sigiriya",
    index: "02",
    region: "Cultural Triangle",
    coords: "7.9570° N, 80.7603° E",
    name: "Greenwood Sigiriya Forest",
    tagline: "Dry-zone canopy living facing Ceylon's sky citadel.",
    description:
      "Elevated timber dwellings nestled in emerald jungle canopy, calibrated for quiet mornings before ascending the ancient Lion Rock.",
    image: "/images/sigiriya.webp",
    secondaryImage: "/images/interior.jpg",
    elevation: "349 m",
    suites: "09 Canopy Villas",
    highlights: [
      "Guided sunrise ascent & heritage walks",
      "Open-air living pavilion & library",
      "Foraged Ayurvedic spa rituals",
    ],
  },
  {
    id: "weligama",
    index: "03",
    region: "Southern Coast",
    coords: "5.9485° N, 80.4589° E",
    name: "Greenwood Weligama Pavilion",
    tagline: "Sculptural coastal architecture opening onto the Indian Ocean.",
    description:
      "Sweeping whitewashed curves and warm timber boardwalks frame twilight sea breezes, salt-air dining, and barefoot coastal calm.",
    image: "/images/landsacape%20exterior.jpg",
    secondaryImage: "/images/pool.jpg",
    elevation: "18 m",
    suites: "14 Ocean Suites",
    highlights: [
      "Private oceanfront dining terrace",
      "Blue-whale & reef boat charters",
      "Architectural wellness pavilion",
    ],
  },
  {
    id: "kandy",
    index: "04",
    region: "Central Highlands",
    coords: "7.2936° N, 80.6413° E",
    name: "Greenwood Kandy Heritage",
    tagline: "Hill-country sanctuary steps from the royal lake & temple.",
    description:
      "An intimate highland residence blending colonial proportions, carved timber shutters, and private access to Kandy's living traditions.",
    image: "/images/Dalada_maligawa.jpg",
    secondaryImage: "/images/interior.jpg",
    imagePosition: "object-[50%_26%]",
    elevation: "500 m",
    suites: "08 Manor Suites",
    highlights: [
      "Curated Temple of the Tooth twilight tour",
      "Single-estate Ceylon tea tastings",
      "Mist-garden veranda & fire-lit dining",
    ],
  },
];

export const CRAFT_FRAMES: CraftFrame[] = [
  {
    id: "chalet-craft",
    category: "Architecture",
    title: "Hand-dressed Burma & local timber interiors",
    detail:
      "Warm hardwood planking and louvered shutters frame unbroken forest greenery from every bedside.",
    image: "/images/bedroom.jpg",
    speed: -12,
    aspect: "aspect-[4/3]",
  },
  {
    id: "lounge-curation",
    category: "Living Spaces",
    title: "Breezy salons layered with Sri Lankan art",
    detail:
      "Custom cane seating, brass bells, and contemporary island paintings anchor each communal pavilion.",
    image: "/images/interior.jpg",
    speed: 14,
    aspect: "aspect-[4/3]",
  },
  {
    id: "poolside-calm",
    category: "Water & Shade",
    title: "Palm-dappled stillness between safari drives",
    detail:
      "Return from dusty red-earth tracks to cobalt courtyard waters framed by coconut fronds.",
    image: "/images/pool.jpg",
    speed: -10,
    aspect: "aspect-[16/10]",
  },
  {
    id: "coastal-forms",
    category: "Twilight Horizons",
    title: "Organic silhouettes shaped for monsoon light",
    detail:
      "Low-slung timber eaves and vaulted shells capture ocean breezes from dusk into starlight.",
    image: "/images/landsacape%20exterior.jpg",
    speed: 12,
    aspect: "aspect-[16/10]",
  },
];

export const SCROLL_STATIONS = [
  { id: "hero", label: "Arrival", coords: "7.8731° N, 80.7718° E" },
  { id: "ethos", label: "Ethos", coords: "6.4388° N, 80.8886° E" },
  { id: "sanctuaries", label: "Sanctuaries", coords: "7.9570° N, 80.7603° E" },
  { id: "craft", label: "Craft", coords: "5.9485° N, 80.4589° E" },
  { id: "inquire", label: "Reserve", coords: "6.9497° N, 80.7891° E" },
];
