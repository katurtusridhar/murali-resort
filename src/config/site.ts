export interface VenueSpace {
  id: string;
  name: string;
  subtitle: string;
  category: "indoor" | "outdoor" | "hospitality";
  tagline: string;
  capacityLabel: string;
  description: string;
  idealFor: string[];
  features: string[];
  image: string;
  heroImage: string;
  gallery: string[];
}

export interface EventCategory {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  suitableVenues: string[];
  highlights: string[];
  coverImage: string;
  gallery: string[];
}

export interface GalleryMediaItem {
  id: string;
  image: string;
  title: string;
  category: "venues" | "weddings" | "corporate" | "outdoor";
  alt: string;
}

const CONTACT_EMAIL = process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim() || "";

export const siteConfig = {
  name: "Murali Resort",
  legalName: "Murali Resort & Convention Center",
  tagline: "Poranki, Vijayawada • Weddings, Conventions & Celebrations",
  locationName: "Poranki, Vijayawada, Andhra Pradesh",
  url: process.env.NEXT_PUBLIC_SITE_URL?.trim() || "https://www.muraliresort.com",
  address: {
    street: "Survey No - 134, Poranki-Nidamanuru Road",
    landmark: "Opposite Narayanapuram Colony Bus Stop",
    locality: "Poranki Rural",
    city: "Vijayawada",
    state: "Andhra Pradesh",
    postalCode: "521137",
    country: "India",
    shortFormatted: "Survey No - 134, Poranki-Nidamanuru Road, Poranki, Vijayawada, AP 521137",
    formatted:
      "Survey No - 134, Poranki-Nidamanuru Road, Opposite Narayanapuram Colony Bus Stop, Poranki Rural, Poranki, Vijayawada, Andhra Pradesh 521137",
  },
  coordinates: {
    lat: 16.496928751195867,
    lng: 80.71897026622067,
  },
  phones: {
    primary: "+919502507999",
    secondary: "+919440883676",
    displayPrimary: "+91 95025 07999",
    displaySecondary: "+91 94408 83676",
  },
  email: CONTACT_EMAIL,
  whatsapp: {
    number: "919502507999",
    prefilledMessage:
      "Hello Murali Resort, I would like to enquire about hosting an event at your Vijayawada property.",
    link: "https://wa.me/919502507999?text=Hello%20Murali%20Resort%2C%20I%20would%20like%20to%20enquire%20about%20hosting%20an%20event%20at%20your%20Vijayawada%20property.",
  },
  mapsLink: "https://maps.app.goo.gl/yzuQ8TLbJ3FSdTcQ7",
  operatingHours: "Mon - Sun: 9:00 AM - 8:00 PM",
  meta: {
    title: "Murali Resort | Luxury Resort & Convention Center — Vijayawada",
    description:
      "Discover Murali Resort in Poranki, Vijayawada. Explore our pillarless Grand Convention Hall, Panoramic Glass Boutique Hall, manicured open-air event lawns, dedicated dining hall, and on-site guest suites.",
  },
} as const;

export const venueSpaces: VenueSpace[] = [
  {
    id: "grand-convention-hall",
    name: "Grand Convention & Banquet Hall",
    subtitle: "Pillarless Architectural Scale",
    category: "indoor",
    tagline: "Column-free grandeur engineered for weddings, galas, and conventions.",
    capacityLabel: "Up to 800 Seated Guests",
    description:
      "Our flagship indoor auditorium delivers uninterrupted sightlines beneath coffered chandelier ceilings. Designed for royal mandapams, keynote assemblies, and grand receptions with integrated acoustics and central air conditioning.",
    idealFor: ["Grand Weddings", "Receptions", "Corporate Conventions", "Sangeet Galas"],
    features: [
      "Column-free interior layout with clear sightlines",
      "Modular seating for up to 800 guests",
      "Coffered architectural ceiling & crystal chandeliers",
      "Multi-zone air conditioning & acoustic treatment",
      "Dedicated stage power & backstage access corridors",
    ],
    image: "/images/gallery/venue-grand-hall.webp",
    heroImage: "/images/gallery/venue-grand-hall-wide-1.webp",
    gallery: [
      "/images/gallery/venue-grand-hall-wide-1.webp",
      "/images/gallery/venue-grand-hall-wide-2.webp",
      "/images/gallery/venue-grand-hall.webp",
      "/images/gallery/event-conference-1.webp",
    ],
  },
  {
    id: "panoramic-glass-hall",
    name: "Panoramic Glass Boutique Hall",
    subtitle: "Daylight Elegance & Countryside Views",
    category: "indoor",
    tagline: "Floor-to-ceiling glass curtain walls overlooking lush green fields.",
    capacityLabel: "Boutique Indoor Gatherings",
    description:
      "Framed by soaring glass facades and polished marble floors, this light-filled boutique hall brings Vijayawada's serene green landscape directly into your ceremony. Sculptural ring chandeliers shift effortlessly from sunlit morning rituals to warm evening celebrations.",
    idealFor: ["Engagements", "Daytime Muhurtham", "Half-Saree Ceremonies", "Executive Summits"],
    features: [
      "Floor-to-ceiling panoramic glass curtain walls",
      "Unobstructed views of surrounding green fields",
      "Sculptural modern ring chandeliers & warm cove lighting",
      "Polished marble flooring with soundproofed glazing",
    ],
    image: "/images/gallery/venue-glass-hall.webp",
    heroImage: "/images/gallery/venue-foyer-wide.webp",
    gallery: [
      "/images/gallery/venue-glass-hall.webp",
      "/images/gallery/venue-glass-hall-alt.webp",
      "/images/gallery/venue-foyer.webp",
      "/images/gallery/venue-foyer-wide.webp",
    ],
  },
  {
    id: "manicured-event-lawn",
    name: "Manicured Open-Air Lawn",
    subtitle: "Starlit Receptions & Sangeet Nights",
    category: "outdoor",
    tagline: "Expansive landscaped green lawns bathed in warm evening illumination.",
    capacityLabel: "Up to 2,000 Combined Venue",
    description:
      "Surrounded by palms and open sky, our manicured event lawn creates an atmospheric outdoor stage for evening receptions, sangeet nights, and open-air buffet dinners. Connects seamlessly with the indoor foyer and dedicated catering service lanes.",
    idealFor: ["Open-Air Receptions", "Sangeet & Mehendi", "Starlit Dinners", "Cultural Gatherings"],
    features: [
      "Lush natural lawn grounds with level stage footing",
      "Warm festoon canopy & architectural facade lighting",
      "Combined indoor-outdoor capacity up to 2,000 guests",
      "Separate catering & service gate access",
    ],
    image: "/images/gallery/venue-lawn-evening.webp",
    heroImage: "/images/gallery/venue-entrance-night.webp",
    gallery: [
      "/images/gallery/venue-lawn-evening.webp",
      "/images/gallery/venue-entrance-night.webp",
      "/images/gallery/exterior-night.webp",
      "/images/hero-aerial-2.webp",
    ],
  },
  {
    id: "traditional-dining-hall",
    name: "Dedicated Traditional Dining Hall",
    subtitle: "Seamless Culinary & Banana-Leaf Service",
    category: "indoor",
    tagline: "A separate culinary wing keeping ceremonies serene and dining unhurried.",
    capacityLabel: "Dedicated Banquet Wing",
    description:
      "Separating the dining wing from the main ceremonial hall preserves acoustic calm during vows and keynotes. Built with wide linear serving aisles for authentic South Indian banana-leaf meals as well as spacious buffet counters.",
    idealFor: ["Traditional Wedding Feasts", "Banana-Leaf Service", "Grand Buffets", "Corporate Luncheons"],
    features: [
      "Linear table geometry tailored for banana-leaf dining",
      "Covered direct flow from main convention hall",
      "Dedicated catering staging & ventilation",
      "Easy-clean marble flooring & generous aisles",
    ],
    image: "/images/gallery/venue-dining-hall.webp",
    heroImage: "/images/gallery/venue-dining-hall.webp",
    gallery: [
      "/images/gallery/venue-dining-hall.webp",
      "/images/gallery/venue-corridor.webp",
    ],
  },
  {
    id: "grand-foyer-lounge",
    name: "Grand Glass Foyer & Waiting Lounge",
    subtitle: "Soaring Arrival Atrium",
    category: "indoor",
    tagline: "A sunlit welcome space leading guests from the circular portico into the halls.",
    capacityLabel: "Pre-Function Welcome Atrium",
    description:
      "Your guests' first interior impression. Sunlight pours across mirror-polished marble beside plush lounge seating, creating an unhurried pre-function space for welcome rituals, registration desks, and family portraits.",
    idealFor: ["Guest Welcome", "Delegate Registration", "High-Tea Mingling", "Family Portraits"],
    features: [
      "Double-height glass vestibule & circular driveway portico",
      "Designer lounge seating clusters",
      "Step-free barrier-free access into main halls",
      "Direct corridor links to all wings",
    ],
    image: "/images/gallery/venue-waiting-lounge.webp",
    heroImage: "/images/gallery/venue-foyer.webp",
    gallery: [
      "/images/gallery/venue-waiting-lounge.webp",
      "/images/gallery/venue-foyer.webp",
      "/images/gallery/venue-foyer-day.webp",
    ],
  },
  {
    id: "luxury-guest-suites",
    name: "On-Site Guest Suites",
    subtitle: "Private Comfort Steps from the Venue",
    category: "hospitality",
    tagline: "Air-conditioned private rooms for couples, immediate families, and VIP hosts.",
    capacityLabel: "Private On-Site Stays",
    description:
      "Thoughtfully appointed air-conditioned guest rooms right within the resort property. Couples, elders, and out-of-town hosts can rest, prepare wardrobe changes, and refresh between multi-day ceremonies without ever leaving the grounds.",
    idealFor: ["Bridal & Groom Preparation", "Immediate Family Stay", "Keynote Speakers", "Elder Comfort"],
    features: [
      "Air-conditioned private rooms with en-suite baths",
      "Dressing vanities & lounge seating",
      "Quiet secure access steps from the ceremonial hall",
      "Dedicated on-site hospitality support",
    ],
    image: "/images/gallery/venue-guest-suite.webp",
    heroImage: "/images/gallery/venue-guest-suite.webp",
    gallery: [
      "/images/gallery/venue-guest-suite.webp",
      "/images/gallery/venue-waiting-lounge.webp",
    ],
  },
];

export const eventCategories: EventCategory[] = [
  {
    id: "weddings-muhurtham",
    title: "Weddings & Muhurtham",
    subtitle: "Sacred Traditions in Architectural Grandeur",
    description:
      "From auspicious morning muhurthams beneath ornate floral mandapams to traditional banana-leaf wedding feasts in our separate dining wing, Murali Resort handles multi-ritual celebrations with warmth and grace.",
    suitableVenues: ["Grand Convention & Banquet Hall", "Dedicated Traditional Dining Hall", "On-Site Guest Suites"],
    highlights: [
      "Pillarless hall accommodates monumental mandapam sets and floral aisles",
      "Dedicated traditional dining wing keeps ceremonial halls peaceful",
      "Private on-site suites for bridal dressing and family rest",
      "Expansive on-site parking and circular portico drop-off",
    ],
    coverImage: "/images/gallery/wedding-mandapam-gold.webp",
    gallery: [
      "/images/gallery/wedding-mandapam-gold.webp",
      "/images/gallery/wedding-crimson-royal.webp",
      "/images/gallery/wedding-walkway.webp",
      "/images/gallery/wedding-ceremony-warm.webp",
    ],
  },
  {
    id: "receptions-sangeet",
    title: "Receptions & Sangeet Evenings",
    subtitle: "Starlit Lawns, Music & Joyous Festivities",
    description:
      "Celebrate under open evening skies on the illuminated lawn or beneath crystal chandeliers indoors. Wide power and stage infrastructure supports live orchestras, LED backdrops, and curated buffet spreads.",
    suitableVenues: ["Manicured Open-Air Lawn", "Grand Convention & Banquet Hall", "Grand Glass Foyer"],
    highlights: [
      "Illuminated open-air lawn for twilight cocktails and sangeet nights",
      "High ceilings accommodating cascading floral installations & stage rigging",
      "Separate catering & service gates for seamless hospitality flow",
    ],
    coverImage: "/images/gallery/wedding-reception-floral.webp",
    gallery: [
      "/images/gallery/wedding-reception-floral.webp",
      "/images/gallery/venue-lawn-evening.webp",
      "/images/gallery/venue-entrance-night.webp",
      "/images/gallery/wedding-mandapam-crimson.webp",
    ],
  },
  {
    id: "corporate-conventions",
    title: "Corporate Conventions & Summits",
    subtitle: "Clear Sightlines & Seamless Delegate Flow",
    description:
      "Host regional dealer meets, annual corporate assemblies, product launches, and academic conferences in Vijayawada. Pillarless architecture ensures every delegate enjoys unobstructed views of ultra-wide presentation screens.",
    suitableVenues: ["Grand Convention & Banquet Hall", "Panoramic Glass Boutique Hall", "Grand Glass Foyer"],
    highlights: [
      "Pillarless auditorium built for large-format stage & LED screens",
      "Sunlit foyer ideal for delegate registration & networking breaks",
      "Easy road access on Poranki-Nidamanuru Road for regional guests",
    ],
    coverImage: "/images/gallery/event-conference-1.webp",
    gallery: [
      "/images/gallery/event-conference-1.webp",
      "/images/gallery/event-conference-2.webp",
      "/images/gallery/venue-grand-hall-wide-1.webp",
    ],
  },
  {
    id: "social-celebrations",
    title: "Social Celebrations & Milestones",
    subtitle: "Engagements, Half-Saree, Anniversaries & Gatherings",
    description:
      "Intimate or grand, family milestones thrive in our natural-light glass hall and manicured outdoor grounds. Step-free ground-floor access welcomes elders comfortably while offering joyful space for family portraits.",
    suitableVenues: ["Panoramic Glass Boutique Hall", "Manicured Open-Air Lawn", "Dedicated Traditional Dining Hall"],
    highlights: [
      "Daylight-filled glass hall overlooking serene green fields",
      "Step-free entry and accessible ground-floor movement",
      "Flexible stage setups for intimate or mid-sized celebrations",
    ],
    coverImage: "/images/gallery/venue-glass-hall.webp",
    gallery: [
      "/images/gallery/venue-glass-hall.webp",
      "/images/gallery/venue-intimate-stage.webp",
      "/images/gallery/venue-lawn-evening.webp",
    ],
  },
];

export const galleryItems: GalleryMediaItem[] = [
  {
    id: "grand-hall-wide",
    image: "/images/gallery/venue-grand-hall-wide-1.webp",
    title: "Grand Convention Hall — Wide Perspective",
    category: "venues",
    alt: "Pillarless Grand Convention Hall with illuminated coffered ceiling at Murali Resort",
  },
  {
    id: "wedding-mandapam-gold",
    image: "/images/gallery/wedding-mandapam-gold.webp",
    title: "Traditional Golden Mandapam",
    category: "weddings",
    alt: "Ornate golden wedding mandapam setup inside the Grand Convention Hall",
  },
  {
    id: "panoramic-glass-hall",
    image: "/images/gallery/venue-glass-hall.webp",
    title: "Panoramic Glass Boutique Hall",
    category: "venues",
    alt: "Sunlit glass-walled boutique hall overlooking green fields in Poranki, Vijayawada",
  },
  {
    id: "wedding-walkway",
    image: "/images/gallery/wedding-walkway.webp",
    title: "Royal Floral Ceremonial Aisle",
    category: "weddings",
    alt: "Red carpet wedding walkway lined with floral pillars and crystal chandeliers",
  },
  {
    id: "lawn-evening",
    image: "/images/gallery/venue-lawn-evening.webp",
    title: "Open-Air Lawn Under Festoon Lights",
    category: "outdoor",
    alt: "Evening celebration on the manicured open-air lawn under string lights",
  },
  {
    id: "conference-keynote",
    image: "/images/gallery/event-conference-1.webp",
    title: "Corporate Convention & Keynote Stage",
    category: "corporate",
    alt: "Large corporate summit assembly inside the Grand Convention Hall",
  },
  {
    id: "reception-floral",
    image: "/images/gallery/wedding-reception-floral.webp",
    title: "Lavender Floral Reception Stage",
    category: "weddings",
    alt: "Grand wedding reception stage decorated with lavender florals and lighting",
  },
  {
    id: "entrance-night",
    image: "/images/gallery/venue-entrance-night.webp",
    title: "Illuminated Arrival Portico",
    category: "outdoor",
    alt: "Murali Resort glass entrance decorated with fresh marigold and jasmine garlands at dusk",
  },
  {
    id: "crimson-royal",
    image: "/images/gallery/wedding-crimson-royal.webp",
    title: "Crimson Drapery Banquet Setup",
    category: "weddings",
    alt: "Royal crimson ceiling drapery and banquet seating for an evening wedding",
  },
  {
    id: "grand-foyer",
    image: "/images/gallery/venue-foyer.webp",
    title: "Double-Height Glass Foyer",
    category: "venues",
    alt: "Sunlit grand glass foyer leading toward the convention hall entrance",
  },
  {
    id: "conference-delegates",
    image: "/images/gallery/event-conference-2.webp",
    title: "Executive Delegate Seating",
    category: "corporate",
    alt: "Seated delegates attending a business conference at Murali Resort",
  },
  {
    id: "dining-hall",
    image: "/images/gallery/venue-dining-hall.webp",
    title: "Dedicated Traditional Dining Wing",
    category: "venues",
    alt: "Traditional South Indian banana-leaf dining hall setup at Murali Resort",
  },
  {
    id: "exterior-night",
    image: "/images/gallery/exterior-night.webp",
    title: "Twilight Architectural Facade",
    category: "outdoor",
    alt: "Murali Resort architectural glass exterior illuminated against the night sky",
  },
  {
    id: "ceremony-warm",
    image: "/images/gallery/wedding-ceremony-warm.webp",
    title: "Sacred Vedic Ceremony",
    category: "weddings",
    alt: "Traditional wedding ceremony framed by floral arches and brass lamps",
  },
  {
    id: "waiting-lounge",
    image: "/images/gallery/venue-waiting-lounge.webp",
    title: "Guest Waiting Lounge",
    category: "venues",
    alt: "Modern guest waiting lounge with plush seating and marble flooring",
  },
  {
    id: "guest-suite",
    image: "/images/gallery/venue-guest-suite.webp",
    title: "On-Site Executive Guest Suite",
    category: "venues",
    alt: "Air-conditioned private guest accommodation suite at Murali Resort",
  },
];

export const resortFacilities = [
  {
    id: "convention",
    title: "Pillarless Convention Hall",
    shortDesc: "Modular seating for up to 800 guests.",
    fullDesc:
      "Our flagship indoor hall removes structural columns so every guest has an unobstructed view of the stage. Soundproofed walls, programmable ceiling chandeliers, and multi-zone air conditioning adapt smoothly from sacred morning ceremonies to executive keynotes.",
    image: "/images/gallery/venue-grand-hall.webp",
    features: ["Up to 800 Seated", "Column-Free Design", "Acoustic Treatment", "Programmable Lighting"],
  },
  {
    id: "glass-hall",
    title: "Panoramic Glass Boutique Hall",
    shortDesc: "Floor-to-ceiling natural light & green views.",
    fullDesc:
      "Surrounded by soaring curtain glass overlooking Vijayawada's green countryside, this space gives engagements, daytime weddings, and executive sessions effortless daylight warmth and Italian marble elegance.",
    image: "/images/gallery/venue-glass-hall.webp",
    features: ["Panoramic Glass Walls", "Countryside Views", "Ring Chandeliers", "Marble Flooring"],
  },
  {
    id: "outdoors",
    title: "Manicured Open-Air Lawns",
    shortDesc: "Expansive grounds for starlit receptions.",
    fullDesc:
      "Give guests open breezes and natural sky above manicured green turf. Warm festoon canopy lighting, perimeter palms, and dedicated catering lanes support sangeet nights, cocktail receptions, and combined gatherings up to 2,000 guests.",
    image: "/images/gallery/venue-lawn-evening.webp",
    features: ["Up to 2,000 Combined", "Evening Festoon Lights", "Open-Air Staging", "Service Lane Access"],
  },
  {
    id: "culinary",
    title: "Dedicated Traditional Dining Wing",
    shortDesc: "Hygienic separate wing for feasts & buffets.",
    fullDesc:
      "A dedicated culinary wing separated from the ceremonial hall keeps wedding programs calm while allowing effortless turnover for traditional South Indian banana-leaf dining and grand multi-cuisine buffets.",
    image: "/images/gallery/venue-dining-hall.webp",
    features: ["Banana-Leaf Layout", "Grand Buffet Aisles", "Covered Hall Link", "Dedicated Pantries"],
  },
  {
    id: "suites",
    title: "On-Site Guest Suites",
    shortDesc: "Private air-conditioned rooms steps from the hall.",
    fullDesc:
      "Relax and change attire without leaving the property. Our private air-conditioned suites give the wedding couple, immediate family, and VIP guests quiet comfort directly connected to the main venues.",
    image: "/images/gallery/venue-guest-suite.webp",
    features: ["Air-Conditioned Suites", "En-Suite Bathrooms", "Dressing Vanities", "Direct Hall Access"],
  },
  {
    id: "logistics",
    title: "Parking, Power & Accessibility",
    shortDesc: "Circular portico drop-off & full backup.",
    fullDesc:
      "Every operational detail is engineered for calm hospitality: spacious on-site parking, a covered circular portico driveway, step-free access for senior guests, and 100% silent generator power backup.",
    image: "/images/gallery/venue-waiting-lounge.webp",
    features: ["Expansive Parking", "Circular Portico", "Silent Power Backup", "Step-Free Access"],
  },
];

export const faqs = [
  {
    q: "Where is Murali Resort located in Vijayawada?",
    a: "Murali Resort is located at Survey No - 134 on Poranki-Nidamanuru Road, opposite Narayanapuram Colony Bus Stop in Poranki, Vijayawada, Andhra Pradesh 521137. It offers straightforward road access from Vijayawada city center, railway station, and Gannavaram Airport.",
  },
  {
    q: "What guest capacities can Murali Resort accommodate?",
    a: "Our Grand Convention Hall supports up to 800 seated guests in modular configurations, while combined indoor and open-air lawn events accommodate up to 2,000 guests. Our Panoramic Glass Boutique Hall also suits smaller engagements, daytime functions, and corporate sessions.",
  },
  {
    q: "Can we combine indoor ceremonies with an outdoor evening reception?",
    a: "Yes. Many hosts hold morning muhurtham ceremonies inside the climate-controlled Grand Convention Hall or Glass Boutique Hall, followed by an evening reception or sangeet on the illuminated Open-Air Lawn.",
  },
  {
    q: "Is there a separate hall for traditional banana-leaf dining?",
    a: "Yes. Murali Resort includes a Dedicated Traditional Dining Wing separated from the ceremonial floor, built specifically for comfortable sit-down banana-leaf service and organized buffet movement.",
  },
  {
    q: "Are private rooms or bridal suites available on-site?",
    a: "Yes. Air-conditioned on-site guest suites are available within the resort grounds for the wedding couple, immediate family, and VIP guests to rest and change attire conveniently.",
  },
  {
    q: "How do we check open dates or schedule a site tour?",
    a: "All availability checks, venue walkthroughs, and bespoke event arrangements are handled directly by our hospitality team. Call +91 95025 07999 or +91 94408 83676, message us on WhatsApp, or submit your details on our Contact page.",
  },
];
