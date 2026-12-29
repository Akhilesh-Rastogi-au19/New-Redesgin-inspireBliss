// Import all event photos from nested folders
const images = import.meta.glob(
  "../assets/banners/events/**/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG,WEBP}",
  {
    eager: true,
    query: "?url",
    import: "default",
  }
);

const basePath = "../assets/banners/events/";

// Shuffle images using Fisher-Yates algorithm
const shuffleImages = (items) => {
  const shuffled = [...items];

  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));

    [shuffled[i], shuffled[j]] = [
      shuffled[j],
      shuffled[i],
    ];
  }

  return shuffled;
};

// Automatically load event images
const getEventImages = (folder) => {
  const eventImages = Object.entries(images)
    .filter(([path]) =>
      path.startsWith(`${basePath}${folder}/`)
    )
    .sort(([a], [b]) =>
      a.localeCompare(b, undefined, { numeric: true })
    );

  // Find the dedicated cover photo
  const coverImage = eventImages.find(([path]) =>
    /\/cover\.(jpg|jpeg|png|webp)$/i.test(path)
  );

  // Separate cover from remaining photos
  const remainingImages = eventImages.filter(
    ([path]) => path !== coverImage?.[0]
  );

  // Randomly shuffle remaining photos
  const shuffledImages = shuffleImages(remainingImages);

  // Keep cover photo at first position
  const orderedImages = coverImage
    ? [coverImage, ...shuffledImages]
    : shuffledImages;

  // Return image URLs
  return orderedImages.map(([, url]) => url);
};

// All registered events
const eventList = [

  // =====================================
  // 1. GOVERNMENT EVENTS & SUMMITS
  // =====================================

  {
    id: 1,
    title: "UP-Japan Investment Meet",
    category: "Government Events & Summits",
    folder: "government-events/up-japan-investment-meet",
  },
  {
    id: 2,
    title: "AI Viksit",
    category: "Government Events & Summits",
    folder: "government-events/ai-viksit",
  },
  // {
  //   id: 3,
  //   title: "ET Government 5th Edition Conclave",
  //   category: "Government Events & Summits",
  //   folder: "government-events/et-govt-5th-edition-conclave",
  // },
  // {
  //   id: 4,
  //   title: "GovAI Leadership Forum",
  //   category: "Government Events & Summits",
  //   folder: "government-events/govai-leadership-forum",
  // },
  {
    id: 5,
    title: "ESDS GovernanceX",
    category: "Government Events & Summits",
    folder: "government-events/esds-governancex",
  },
  {
    id: 6,
    title: "GST Bhawan Event",
    category: "Government Events & Summits",
    folder: "government-events/gst-bhawan-event",
  },
  {
    id: 7,
    title: "Shramveer Gaurav Samaroh",
    category: "Government Events & Summits",
    folder: "government-events/shramveer-gaurav-samaroh",
  },

  // =====================================
  // 2. CORPORATE CONFERENCES
  // =====================================

  {
    id: 8,
    title: "AI & Health Innovation Conference",
    category: "Corporate Conferences",
    folder: "corporate-conferences/ai-health-innovation-conference",
  },
  {
    id: 9,
    title: "Digital Innovation Summit",
    category: "Corporate Conferences",
    folder: "corporate-conferences/digital-innovation-summit",
  },
  {
    id: 10,
    title: "Medanta Neuro Conclave",
    category: "Corporate Conferences",
    folder: "corporate-conferences/medanta-neuro-conclave",
  },
  {
    id: 11,
    title: "FUPC AGM & Expo",
    category: "Corporate Conferences",
    folder: "corporate-conferences/fupc-agm-expo",
  },
  // {
  //   id: 12,
  //   title: "Alembic Conference Meet",
  //   category: "Corporate Conferences",
  //   folder: "corporate-conferences/alembic-conference-meet",
  // },

  // =====================================
  // 3. AUTO & PRODUCT LAUNCHES
  // =====================================

  {
    id: 13,
    title: "Tata Sierra EV Launch",
    category: "Auto & Product Launches",
    folder: "auto-product-launches/tata-sierra-ev-launch",
  },
  {
    id: 14,
    title: "BMW X1 LWB Launch",
    category: "Auto & Product Launches",
    folder: "auto-product-launches/bmw-x1-lwb-launch",
  },
  {
    id: 15,
    title: "Vivo X300 Ultra Launch",
    category: "Auto & Product Launches",
    folder: "auto-product-launches/vivo-x300-ultra-launch",
  },
  {
    id: 16,
    title: "Mercedes-Benz Showroom Launch",
    category: "Auto & Product Launches",
    folder: "auto-product-launches/mercedes-benz-showroom-launch",
  },
  {
    id: 17,
    title: "Aroma Magic Event",
    category: "Auto & Product Launches",
    folder: "auto-product-launches/aroma-magic-event",
  },

  // =====================================
  // 4. SPORTS & LIVE EVENTS
  // =====================================

  {
    id: 18,
    title: "Women's Pro Volleyball League (WPVL)",
    category: "Sports & Live Events",
    folder: "sports-live-events/womans-pro-volleyball-league-wpvl",
  },
  {
    id: 19,
    title: "UP-T20",
    category: "Sports & Live Events",
    folder: "sports-live-events/up-t20",
  },
  // {
  //   id: 20,
  //   title: "SBI Green Marathon",
  //   category: "Sports & Live Events",
  //   folder: "sports-live-events/sbi-green-marathon",
  // },

  // =====================================
  // 5. EXHIBITIONS & BRAND ACTIVATIONS
  // =====================================

  {
    id: 21,
    title: "UP-TEX 2026",
    category: "Exhibitions & Brand Activations",
    folder: "exhibitions-brand-activations/up-tex-2026",
  },
  // {
  //   id: 22,
  //   title: "CISO Secufest",
  //   category: "Exhibitions & Brand Activations",
  //   folder: "exhibitions-brand-activations/ciso-secufest",
  // },
  {
    id: 23,
    title: "Foodees Stall",
    category: "Exhibitions & Brand Activations",
    folder: "exhibitions-brand-activations/foodees-stall",
  },
  {
    id: 24,
    title: "Loom Solar Stall",
    category: "Exhibitions & Brand Activations",
    folder: "exhibitions-brand-activations/loom-solar-stall",
  },
  {
    id: 25,
    title: "Powertrac",
    category: "Exhibitions & Brand Activations",
    folder: "exhibitions-brand-activations/powertrac",
  },
  {
    id: 26,
    title: "Britannica",
    category: "Exhibitions & Brand Activations",
    folder: "exhibitions-brand-activations/britannica",
  },
  {
    id: 27,
    title: "Canter Activity",
    category: "Exhibitions & Brand Activations",
    folder: "exhibitions-brand-activations/canter-activity",
  },
  {
    id: 28,
    title: "Kishan Tak",
    category: "Exhibitions & Brand Activations",
    folder: "exhibitions-brand-activations/kishan-tak",
  },

  // =====================================
  // 6. DEALER MEETS & SPECIAL EVENTS
  // =====================================

  {
    id: 29,
    title: "Shree Cement / Bangur Cement",
    category: "Dealer Meets & Special Events",
    folder: "dealer-meets/shree-cement-bangur-cement",
  },
  {
    id: 30,
    title: "Migsun Achievers Event",
    category: "Dealer Meets & Special Events",
    folder: "dealer-meets/migsun-achievers-event",
  },
  {
    id: 31,
    title: "FICCI FLO (Gulmohar)",
    category: "Dealer Meets & Special Events",
    folder: "dealer-meets/ficci-flo-gulmohar",
  },
  {
    id: 32,
    title: "Freemans",
    category: "Dealer Meets & Special Events",
    folder: "dealer-meets/freemans",
  },
  {
    id: 33,
    title: "Xtreme Echo",
    category: "Dealer Meets & Special Events",
    folder: "dealer-meets/xtreme-echo",
  },
  {
    id: 34,
    title: "Nayyi Naveli",
    category: "Dealer Meets & Special Events",
    folder: "dealer-meets/nayyi-naveli",
  },
];

// Attach images to every registered event
export const allEvents = eventList.map((event) => ({
  ...event,
  images: getEventImages(event.folder),
}));

// Hide empty event folders from the website
const events = allEvents.filter(
  (event) => event.images.length > 0
);

// Debugging in development mode
if (import.meta.env.DEV) {
  console.log(
    "Total Imported Images:",
    Object.keys(images).length
  );

  console.log("Total Registered Events:", allEvents.length);

  console.log("Visible Events:", events.length);

  console.log(
    "Empty Events:",
    allEvents.length - events.length
  );

  console.table(
    allEvents.map((event) => ({
      Event: event.title,
      Category: event.category,
      Photos: event.images.length,
      Status: event.images.length > 0 ? "Visible" : "Hidden",
    }))
  );
}

export default events;