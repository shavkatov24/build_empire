
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.6.1/firebase-app.js";
import { getAuth, signInAnonymously, signInWithCustomToken } from "https://www.gstatic.com/firebasejs/11.6.1/firebase-auth.js";
import {
  getFirestore,
  collection,
  doc,
  setDoc,
  addDoc,
  updateDoc,
  deleteDoc,
  onSnapshot
} from "https://www.gstatic.com/firebasejs/11.6.1/firebase-firestore.js";


const INITIAL_PROJECTS = [
  // 5 LUXURY VILLAS
  {
    id: "proj-v1",
    name: "Villa Aurelia Cliffs",
    category: "Luxury Villa",
    location: "Amalfi Coast, Italy",
    area: "2,450 sq.m",
    floors: 3,
    rooms: "9 Suites • Private Spa",
    price: "$38,500,000",
    stage: "Completed & Delivered",
    progress: 100,
    image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80"
    ],
    description: "Cantilevered limestone and acoustic glass estate suspended above the Tyrrhenian Sea with a 40-meter heated infinity pool and private yacht mooring."
  },
  {
    id: "proj-v2",
    name: "Palais Lumière Palm",
    category: "Luxury Villa",
    location: "Palm Jumeirah, Dubai, UAE",
    area: "3,100 sq.m",
    floors: 4,
    rooms: "11 Bedrooms • Cinema",
    price: "$54,000,000",
    stage: "Completed & Delivered",
    progress: 100,
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=1200&q=80"
    ],
    description: "Signature beachfront mega-mansion crafted from book-matched Calacatta marble, triple-height atrium lounges, and subterranean collector garage for 12 supercars."
  },
  {
    id: "proj-v3",
    name: "Château Bellevue Ridge",
    category: "Luxury Villa",
    location: "Lake Geneva, Switzerland",
    area: "2,180 sq.m",
    floors: 3,
    rooms: "8 Suites • Wine Vault",
    price: "$46,200,000",
    stage: "Structural Topping Out",
    progress: 86,
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1200&q=80"
    ],
    description: "Alpine modernist residence engineered with geothermal climate control, bronze architectural louvers, and panoramic glass walls framing Mont Blanc."
  },
  {
    id: "proj-v4",
    name: "Solstice Horizon Estate",
    category: "Luxury Villa",
    location: "Beverly Hills, California, USA",
    area: "2,850 sq.m",
    floors: 3,
    rooms: "10 Bedrooms • Wellness Wing",
    price: "$62,000,000",
    stage: "Completed & Delivered",
    progress: 100,
    image: "https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80"
    ],
    description: "Architectural promontory compound featuring zero-edge reflecting pools, travertine colonnades, and a private outdoor amphitheater overlooking Los Angeles."
  },
  {
    id: "proj-v5",
    name: "Villa Miramar Sanctuary",
    category: "Luxury Villa",
    location: "Marbella, Spain",
    area: "1,950 sq.m",
    floors: 2,
    rooms: "7 Suites • Botanical Courtyard",
    price: "$29,800,000",
    stage: "Under Active Construction",
    progress: 72,
    image: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1200&q=80"
    ],
    description: "Contemporary Mediterranean sanctuary uniting white sculptural concrete, aged teak pergolas, and seamless indoor-outdoor entertaining pavilions."
  },

  // 5 MODERN SKYSCRAPERS
  {
    id: "proj-s1",
    name: "Empire Sovereign Spire",
    category: "Modern Skyscraper",
    location: "DIFC, Dubai, UAE",
    area: "245,000 sq.m",
    floors: 92,
    rooms: "420 Sky Suites & Offices",
    price: "$1,450,000,000",
    stage: "Completed & Delivered",
    progress: 100,
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?auto=format&fit=crop&w=1200&q=80"
    ],
    description: "418-meter aerodynamic diagrid skyscraper clad in gold-tinted solar glass, crowned with a private sky observatory and helipad."
  },
  {
    id: "proj-s2",
    name: "Manhattan Apex Tower",
    category: "Modern Skyscraper",
    location: "Midtown Manhattan, New York, USA",
    area: "198,000 sq.m",
    floors: 78,
    rooms: "310 Ultra-Luxury Units",
    price: "$1,280,000,000",
    stage: "Structural Topping Out",
    progress: 89,
    image: "https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=80"
    ],
    description: "Slender limestone and brushed bronze residential supertall featuring tuned mass damper engineering and 360-degree Central Park views."
  },
  {
    id: "proj-s3",
    name: "Marina Bay Pinnacle",
    category: "Modern Skyscraper",
    location: "Marina Bay, Singapore",
    area: "212,000 sq.m",
    floors: 70,
    rooms: "360 Integrated Suites",
    price: "$980,000,000",
    stage: "Completed & Delivered",
    progress: 100,
    image: "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1464938050520-ef2270bb8ce8?auto=format&fit=crop&w=1200&q=80"
    ],
    description: "Biophilic high-rise landmark incorporating vertical sky gardens every 12 floors, rainwater harvesting facades, and LEED Platinum certification."
  },
  {
    id: "proj-s4",
    name: "Canary Wharf Obsidian",
    category: "Modern Skyscraper",
    location: "London, United Kingdom",
    area: "176,000 sq.m",
    floors: 64,
    rooms: "290 Executive Floors",
    price: "$890,000,000",
    stage: "Under Active Construction",
    progress: 68,
    image: "https://images.unsplash.com/photo-1464938050520-ef2270bb8ce8?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1464938050520-ef2270bb8ce8?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80"
    ],
    description: "Crystalline faceted glass tower on the River Thames engineered with triple-glazed acoustic curtain walls and high-speed double-deck elevators."
  },
  {
    id: "proj-s5",
    name: "Tashkent International Crown",
    category: "Modern Skyscraper",
    location: "Tashkent City IBC, Uzbekistan",
    area: "165,000 sq.m",
    floors: 58,
    rooms: "280 Luxury Residences & HQ",
    price: "$640,000,000",
    stage: "Completed & Delivered",
    progress: 100,
    image: "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?auto=format&fit=crop&w=1200&q=80"
    ],
    description: "Central Asia's premier seismic-isolated skyscraper combining five-star hospitality, diplomatic office suites, and a panoramic sky restaurant."
  },

  // 5 RESIDENTIAL COMPLEXES
  {
    id: "proj-r1",
    name: "The Imperial Gardens",
    category: "Residential Complex",
    location: "Kensington, London, UK",
    area: "88,000 sq.m",
    floors: 14,
    rooms: "145 Residences",
    price: "$520,000,000",
    stage: "Completed & Delivered",
    progress: 100,
    image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1460317442991-0ec209397118?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1515263487990-61b07816b324?auto=format&fit=crop&w=1200&q=80"
    ],
    description: "Gated Portland stone residential enclave surrounding two acres of private landscaped botanical squares, subterranean lap pool, and 24-hour concierge."
  },
  {
    id: "proj-r2",
    name: "Azure Waterfront Residences",
    category: "Residential Complex",
    location: "Miami Beach, Florida, USA",
    area: "112,000 sq.m",
    floors: 26,
    rooms: "210 Oceanfront Homes",
    price: "$610,000,000",
    stage: "Structural Topping Out",
    progress: 84,
    image: "https://images.unsplash.com/photo-1460317442991-0ec209397118?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1460317442991-0ec209397118?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=1200&q=80"
    ],
    description: "Twin curvilinear oceanfront towers with wrap-around glass terraces, private beach club cabanas, and hurricane-rated structural glazing."
  },
  {
    id: "proj-r3",
    name: "Emerald Hills Sanctuary",
    category: "Residential Complex",
    location: "Dubai Hills Estate, UAE",
    area: "135,000 sq.m",
    floors: 18,
    rooms: "320 Luxury Apartments",
    price: "$490,000,000",
    stage: "Completed & Delivered",
    progress: 100,
    image: "https://images.unsplash.com/photo-1515263487990-61b07816b324?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1515263487990-61b07816b324?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1460317442991-0ec209397118?auto=format&fit=crop&w=1200&q=80"
    ],
    description: "Championship golf-course residential community offering resort lagoon pools, smart-home automation, and private wellness pavilions."
  },
  {
    id: "proj-r4",
    name: "Nordic Fjord Terraces",
    category: "Residential Complex",
    location: "Oslo, Norway",
    area: "74,000 sq.m",
    floors: 12,
    rooms: "160 Waterfront Suites",
    price: "$375,000,000",
    stage: "Under Active Construction",
    progress: 63,
    image: "https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1515263487990-61b07816b324?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=80"
    ],
    description: "Zero-emission cross-laminated timber and granite residential quarter featuring private fjord-side saunas and heated promenade walkways."
  },
  {
    id: "proj-r5",
    name: "Silk Road Grand Residences",
    category: "Residential Complex",
    location: "Tashkent, Uzbekistan",
    area: "128,000 sq.m",
    floors: 22,
    rooms: "380 Premium Residences",
    price: "$340,000,000",
    stage: "Completed & Delivered",
    progress: 100,
    image: "https://images.unsplash.com/photo-1574362848149-11496d93a7c7?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1574362848149-11496d93a7c7?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1515263487990-61b07816b324?auto=format&fit=crop&w=1200&q=80"
    ],
    description: "Master-planned luxury residential quarter integrating landscaped boulevards, underground parking, international school, and private resident club."
  },

  // 5 COMMERCIAL BUILDINGS
  {
    id: "proj-c1",
    name: "Aether Financial Center",
    category: "Commercial Building",
    location: "Zurich, Switzerland",
    area: "94,000 sq.m",
    floors: 24,
    rooms: "Class-A Institutional HQ",
    price: "$580,000,000",
    stage: "Completed & Delivered",
    progress: 100,
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80"
    ],
    description: "Ultra-secure private banking and wealth management headquarters featuring column-free trading floors, Tier-IV data vaults, and solar roof atrium."
  },
  {
    id: "proj-c2",
    name: "Vanguard Innovation Campus",
    category: "Commercial Building",
    location: "Silicon Valley, California, USA",
    area: "142,000 sq.m",
    floors: 8,
    rooms: "R&D Labs & Executive Wing",
    price: "$720,000,000",
    stage: "Completed & Delivered",
    progress: 100,
    image: "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1200&q=80"
    ],
    description: "Next-generation corporate headquarters built around a 40-meter clear-span structural steel canopy, cleanroom laboratories, and amphitheater."
  },
  {
    id: "proj-c3",
    name: "Grand Galleria Luxury Mall",
    category: "Commercial Building",
    location: "Milan, Italy",
    area: "118,000 sq.m",
    floors: 6,
    rooms: "180 Flagship Boutiques",
    price: "$650,000,000",
    stage: "Structural Topping Out",
    progress: 82,
    image: "https://images.unsplash.com/photo-1555636222-cae831e670b3?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1555636222-cae831e670b3?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1200&q=80"
    ],
    description: "Haute-couture retail destination topped by a monumental vaulted glass-and-bronze skylight dome and Michelin-starred rooftop dining terraces."
  },
  {
    id: "proj-c4",
    name: "Meridian Trade & Expo Center",
    category: "Commercial Building",
    location: "Frankfurt, Germany",
    area: "160,000 sq.m",
    floors: 16,
    rooms: "Convention Halls & Offices",
    price: "$540,000,000",
    stage: "Under Active Construction",
    progress: 65,
    image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1555636222-cae831e670b3?auto=format&fit=crop&w=1200&q=80"
    ],
    description: "International financial summit and exhibition complex with acoustic modular convention halls and smart AI energy management."
  },
  {
    id: "proj-c5",
    name: "Bosphorus Maritime Exchange",
    category: "Commercial Building",
    location: "Istanbul, Turkey",
    area: "86,000 sq.m",
    floors: 20,
    rooms: "Executive Suites & Marina",
    price: "$430,000,000",
    stage: "Completed & Delivered",
    progress: 100,
    image: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1200&q=80"
    ],
    description: "Waterfront corporate headquarters bridging Europe and Asia with private ferry terminal, diplomatic conference center, and panoramic Bosphorus decks."
  }
];

const INITIAL_PROPERTIES = [
  // 5 LUXURY VILLAS
  {
    id: "prop-1",
    name: "Villa Imperia Seafront",
    category: "Luxury Villas",
    price: "$24,500,000",
    address: "Frond G, Palm Jumeirah, Dubai",
    area: "1,480 sq.m",
    rooms: 7,
    floors: 3,
    image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1000&q=80",
    description: "Private white-sand beachfront villa with double-height travertine salon, infinity pool, and private berth."
  },
  {
    id: "prop-2",
    name: "Villa Bellagio Vista",
    category: "Luxury Villas",
    price: "$19,800,000",
    address: "Lake Como, Lombardy, Italy",
    area: "1,120 sq.m",
    rooms: 6,
    floors: 3,
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1000&q=80",
    description: "Historic-modern fusion estate featuring terraced cypress gardens, boat house, and heated lakeside spa."
  },
  {
    id: "prop-3",
    name: "The Beverly Crest Glass Villa",
    category: "Luxury Villas",
    price: "$32,000,000",
    address: "Trousdale Estates, Beverly Hills, USA",
    area: "1,650 sq.m",
    rooms: 8,
    floors: 2,
    image: "https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=1000&q=80",
    description: "Single-level architectural masterpiece with retractable motorized glass walls and jetliner city-to-ocean views."
  },
  {
    id: "prop-4",
    name: "Villa Al-Noor Royal",
    category: "Luxury Villas",
    price: "$16,900,000",
    address: "Emirates Hills, Dubai, UAE",
    area: "1,390 sq.m",
    rooms: 7,
    floors: 3,
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=80",
    description: "Overlooking the Montgomerie championship fairways with bespoke Italian furnishings and private elevator."
  },
  {
    id: "prop-5",
    name: "Villa Costa Brava Horizon",
    category: "Luxury Villas",
    price: "$14,200,000",
    address: "S'Agaró, Girona, Spain",
    area: "980 sq.m",
    rooms: 6,
    floors: 3,
    image: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1000&q=80",
    description: "Cliffside limestone sanctuary with direct cove access, wine cellar, and solar-integrated smart architecture."
  },

  // 5 APARTMENTS
  {
    id: "prop-6",
    name: "One Hyde Park Sky Residence",
    category: "Apartments",
    price: "$11,500,000",
    address: "Knightsbridge, London, UK",
    area: "420 sq.m",
    rooms: 4,
    floors: 1,
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1000&q=80",
    description: "Lateral park-facing residence finished in book-matched oak, bronze, and Statuario marble with 24/7 hotel service."
  },
  {
    id: "prop-7",
    name: "Empire DIFC Executive Suite",
    category: "Apartments",
    price: "$4,850,000",
    address: "Empire Tower, DIFC, Dubai",
    area: "310 sq.m",
    rooms: 3,
    floors: 1,
    image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1000&q=80",
    description: "High-floor corner residence offering Burj Khalifa skyline panoramas, Gaggenau chef kitchen, and private lift lobby."
  },
  {
    id: "prop-8",
    name: "Fifth Avenue Corner Residence",
    category: "Apartments",
    price: "$13,400,000",
    address: "Fifth Avenue, New York, USA",
    area: "465 sq.m",
    rooms: 4,
    floors: 1,
    image: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1000&q=80",
    description: "Full-service white-glove residence featuring 12-foot ceilings, gallery foyer, and direct Central Park views."
  },
  {
    id: "prop-9",
    name: "Marina Promenade Grand Flat",
    category: "Apartments",
    price: "$3,900,000",
    address: "Marina Bay, Singapore",
    area: "285 sq.m",
    rooms: 3,
    floors: 1,
    image: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1000&q=80",
    description: "Waterfront luxury apartment with private sky loggia, biometric access, and resort infinity lap pool."
  },
  {
    id: "prop-10",
    name: "Tashkent City Boulevard Suite",
    category: "Apartments",
    price: "$1,450,000",
    address: "Tashkent City Park, Uzbekistan",
    area: "260 sq.m",
    rooms: 4,
    floors: 1,
    image: "https://images.unsplash.com/photo-1600573472591-ee6b68d14c68?auto=format&fit=crop&w=1000&q=80",
    description: "Turnkey designer apartment featuring Italian marble baths, acoustic triple glazing, and smart climate automation."
  },

  // 5 PENTHOUSES
  {
    id: "prop-11",
    name: "The Sovereign Triplex Penthouse",
    category: "Penthouses",
    price: "$48,000,000",
    address: "Empire Sovereign Spire, Dubai",
    area: "1,850 sq.m",
    rooms: 6,
    floors: 3,
    image: "https://images.unsplash.com/photo-1600607687644-c7171b42498f?auto=format&fit=crop&w=1000&q=80",
    description: "Crowning three-story sky palace with private rooftop infinity pool, glass elevator, and 360-degree Arabian Gulf views."
  },
  {
    id: "prop-12",
    name: "Central Park Crown Penthouse",
    category: "Penthouses",
    price: "$55,000,000",
    address: "Billionaires' Row, Manhattan, NY",
    area: "1,420 sq.m",
    rooms: 5,
    floors: 2,
    image: "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=1000&q=80",
    description: "Duplex sky residence featuring a 100-foot great room, private outdoor loggia, and bespoke bronze staircase."
  },
  {
    id: "prop-13",
    name: "Mayfair Royal Sky Duplex",
    category: "Penthouses",
    price: "$29,500,000",
    address: "Grosvenor Square, London, UK",
    area: "890 sq.m",
    rooms: 5,
    floors: 2,
    image: "https://images.unsplash.com/photo-1600566752355-35792bedcfea?auto=format&fit=crop&w=1000&q=80",
    description: "Discreet Mayfair penthouse boasting landscaped wrap-around terraces, private cinema, and temperature-controlled wine room."
  },
  {
    id: "prop-14",
    name: "Monaco Harbor Sky Villa",
    category: "Penthouses",
    price: "$42,000,000",
    address: "Monte Carlo, Monaco",
    area: "960 sq.m",
    rooms: 4,
    floors: 2,
    image: "https://images.unsplash.com/photo-1600585152220-90363fe7e115?auto=format&fit=crop&w=1000&q=80",
    description: "Overlooking Port Hercule yacht harbor with rooftop plunge pool, outdoor summer kitchen, and bulletproof glazing."
  },
  {
    id: "prop-15",
    name: "Zurich Lakeview Penthouse",
    category: "Penthouses",
    price: "$18,700,000",
    address: "Seefeld, Zurich, Switzerland",
    area: "640 sq.m",
    rooms: 4,
    floors: 2,
    image: "https://images.unsplash.com/photo-1600210491892-03d54c0aaf87?auto=format&fit=crop&w=1000&q=80",
    description: "Minimalist Swiss architectural duplex with private wellness sauna, alpine terrace, and direct underground vault access."
  },

  // 5 MODERN HOUSES
  {
    id: "prop-16",
    name: "Nordic Timber & Glass House",
    category: "Modern Houses",
    price: "$6,400,000",
    address: "Holmenkollen, Oslo, Norway",
    area: "620 sq.m",
    rooms: 5,
    floors: 2,
    image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1000&q=80",
    description: "Cantilevered contemporary residence nestled in pine forest with triple-glazed thermal walls and geothermal heating."
  },
  {
    id: "prop-17",
    name: "Kyoto Zen Courtyard House",
    category: "Modern Houses",
    price: "$7,900,000",
    address: "Higashiyama, Kyoto, Japan",
    area: "540 sq.m",
    rooms: 4,
    floors: 2,
    image: "https://images.unsplash.com/photo-1600047509358-9dc75507daeb?auto=format&fit=crop&w=1000&q=80",
    description: "Architectural concrete and hinoki cedar residence centered around a tranquil maple water courtyard."
  },
  {
    id: "prop-18",
    name: "Aspen Alpine Modern Residence",
    category: "Modern Houses",
    price: "$15,800,000",
    address: "Red Mountain, Aspen, Colorado",
    area: "840 sq.m",
    rooms: 6,
    floors: 3,
    image: "https://images.unsplash.com/photo-1518780664697-55e3ad937233?auto=format&fit=crop&w=1000&q=80",
    description: "Ski-in architectural residence constructed with board-formed concrete, blackened steel, and heated stone terraces."
  },
  {
    id: "prop-19",
    name: "Sydney Harbour Pavilion House",
    category: "Modern Houses",
    price: "$12,600,000",
    address: "Vaucluse, Sydney, Australia",
    area: "710 sq.m",
    rooms: 5,
    floors: 3,
    image: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=1000&q=80",
    description: "Sculptural sandstone and glass family residence framing Sydney Harbour Bridge with lap pool and subterranean cinema."
  },
  {
    id: "prop-20",
    name: "Tashkent Diplomatic Smart House",
    category: "Modern Houses",
    price: "$2,850,000",
    address: "Mirzo Ulugbek District, Tashkent",
    area: "680 sq.m",
    rooms: 6,
    floors: 2,
    image: "https://images.unsplash.com/photo-1605276374104-dee2a0ed3cd6?auto=format&fit=crop&w=1000&q=80",
    description: "Private gated modern residence featuring indoor pool, landscaped courtyard, solar roof array, and smart security."
  }
];

const SERVICES_DATA = [
  {
    num: "01",
    title: "Residential Construction",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=80",
    description: "Turnkey construction of ultra-luxury private villas, diplomatic estates, and high-rise residential towers built to international structural codes."
  },
  {
    num: "02",
    title: "Commercial Construction",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=900&q=80",
    description: "Class-A financial skyscrapers, corporate headquarters, luxury retail gallerias, and five-star hospitality landmarks delivered on schedule."
  },
  {
    num: "03",
    title: "Architecture Design",
    image: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=900&q=80",
    description: "Concept-to-blueprint architectural masterplanning, parametric 3D BIM modeling, and iconic facade engineering by award-winning architects."
  },
  {
    num: "04",
    title: "Interior Design",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=900&q=80",
    description: "Bespoke spatial curation featuring rare Italian marbles, custom millwork, architectural lighting scenes, and smart-home integration."
  },
  {
    num: "05",
    title: "Exterior Design",
    image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=900&q=80",
    description: "Monumental curtain-wall facades, cantilevered terraces, infinity water features, and micro-climate landscape architecture."
  },
  {
    num: "06",
    title: "Renovation",
    image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=900&q=80",
    description: "Structural retrofitting, heritage palace restoration, and ultra-modern penthouse transformations with zero compromise on quality."
  },
  {
    num: "07",
    title: "Engineering",
    image: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=900&q=80",
    description: "Deep-foundation piling, seismic isolation, MEP smart grids, wind-tunnel structural optimization, and LEED sustainable systems."
  },
  {
    num: "08",
    title: "Project Management",
    image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=900&q=80",
    description: "End-to-end FIDIC contract administration, cost control, global supply-chain procurement, and strict QA/QC supervision."
  }
];

const ARCHITECTURE_GALLERY = [
  {
    id: "arch-1",
    title: "Parametric Diagrid Tower Concept",
    category: "3D Architecture",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1100&q=80",
    description: "Aerodynamic high-rise structural mesh optimized for wind load reduction and maximum natural daylight."
  },
  {
    id: "arch-2",
    title: "Cantilevered Cliffside Glass Villa",
    category: "Modern Villas",
    image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1100&q=80",
    description: "Post-tensioned concrete slab cantilevered 14 meters over coastal bedrock with frameless glazing."
  },
  {
    id: "arch-3",
    title: "Calacatta & Bronze Double-Height Salon",
    category: "Luxury Interiors",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1100&q=80",
    description: "Bespoke penthouse living gallery combining monolithic stone slabs and recessed warm cove lighting."
  },
  {
    id: "arch-4",
    title: "Crystalline Financial Hub Blueprint",
    category: "Building Designs",
    image: "https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?auto=format&fit=crop&w=1100&q=80",
    description: "Master-planned commercial tower cluster integrating subterranean transit and skybridge atriums."
  },
  {
    id: "arch-5",
    title: "Reflecting Pool & Travertine Pavilion",
    category: "Exterior Projects",
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1100&q=80",
    description: "Evening architectural lighting choreography across zero-edge water basins and natural stone colonnades."
  },
  {
    id: "arch-6",
    title: "Biophilic Sky-Garden Structural Model",
    category: "3D Architecture",
    image: "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?auto=format&fit=crop&w=1100&q=80",
    description: "Multi-level vertical ecosystem integrated into a 70-story tropical commercial tower."
  },
  {
    id: "arch-7",
    title: "Minimalist Alpine Stone Villa",
    category: "Modern Villas",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1100&q=80",
    description: "Precision-cut granite and warm cedar volumes harmonized with mountain topography."
  },
  {
    id: "arch-8",
    title: "Imperial Marble Spa & Atrium",
    category: "Luxury Interiors",
    image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1100&q=80",
    description: "Private wellness sanctuary finished in honed Nero Marquina marble and brushed brass."
  },
  {
    id: "arch-9",
    title: "Sovereign Civic & Expo Dome",
    category: "Building Designs",
    image: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1100&q=80",
    description: "Long-span steel gridshell roof engineering for international exhibitions and cultural forums."
  },
  {
    id: "arch-10",
    title: "Oceanfront Sunset Terrace & Marina",
    category: "Exterior Projects",
    image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1100&q=80",
    description: "Seamless architectural transition from private infinity pool deck to deep-water yacht dock."
  }
];

/* --------------------------------------------------------------------------
   2. APPLICATION STATE & FIREBASE BACKEND INITIALIZATION
   -------------------------------------------------------------------------- */
const state = {
  projects: [],
  properties: [],
  inquiries: [],
  projectFilter: "All",
  projectSearch: "",
  propertyFilter: "All",
  propertySearch: "",
  archFilter: "All",
  consultationContext: "General Executive Consultation",
  isAdminAuthenticated: false,
  firebaseReady: false,
  db: null,
  appId: "build-empire-luxury"
};

const LOCAL_KEYS = {
  PROJECTS: "be_projects_v1",
  PROPERTIES: "be_properties_v1",
  INQUIRIES: "be_inquiries_v1"
};

function loadLocalFallback() {
  const savedProj = localStorage.getItem(LOCAL_KEYS.PROJECTS);
  const savedProp = localStorage.getItem(LOCAL_KEYS.PROPERTIES);
  const savedInq = localStorage.getItem(LOCAL_KEYS.INQUIRIES);

  state.projects = savedProj ? JSON.parse(savedProj) : [...INITIAL_PROJECTS];
  state.properties = savedProp ? JSON.parse(savedProp) : [...INITIAL_PROPERTIES];
  state.inquiries = savedInq ? JSON.parse(savedInq) : [];

  if (!savedProj) localStorage.setItem(LOCAL_KEYS.PROJECTS, JSON.stringify(state.projects));
  if (!savedProp) localStorage.setItem(LOCAL_KEYS.PROPERTIES, JSON.stringify(state.properties));
}

function saveLocalState() {
  localStorage.setItem(LOCAL_KEYS.PROJECTS, JSON.stringify(state.projects));
  localStorage.setItem(LOCAL_KEYS.PROPERTIES, JSON.stringify(state.properties));
  localStorage.setItem(LOCAL_KEYS.INQUIRIES, JSON.stringify(state.inquiries));
}

async function initBackend() {
  loadLocalFallback();
  renderAll();

  try {
    if (typeof __firebase_config !== "undefined" && __firebase_config) {
      const firebaseConfig = JSON.parse(__firebase_config);
      const app = initializeApp(firebaseConfig);
      const auth = getAuth(app);
      const db = getFirestore(app);
      state.db = db;
      state.appId = typeof __app_id !== "undefined" ? __app_id : "build-empire-luxury";

      if (typeof __initial_auth_token !== "undefined" && __initial_auth_token) {
        await signInWithCustomToken(auth, __initial_auth_token);
      } else {
        await signInAnonymously(auth);
      }

      state.firebaseReady = true;
      updateSyncStatus("Cloud Firestore Synced");
      setupFirestoreListeners();
    } else {
      updateSyncStatus("Local Storage Database Active");
    }
  } catch (err) {
    console.warn("Running in local persistence mode:", err.message);
    updateSyncStatus("Local Storage Database Active");
  }
}

function updateSyncStatus(text) {
  const pill = document.getElementById("db-sync-status");
  if (pill) pill.textContent = text;
}

function setupFirestoreListeners() {
  if (!state.firebaseReady || !state.db) return;

  const projCol = collection(state.db, "artifacts", state.appId, "public", "data", "projects");
  const propCol = collection(state.db, "artifacts", state.appId, "public", "data", "properties");
  const inqCol = collection(state.db, "artifacts", state.appId, "public", "data", "inquiries");

  onSnapshot(projCol, async (snap) => {
    if (snap.empty) {
      for (const p of INITIAL_PROJECTS) {
        await setDoc(doc(projCol, p.id), p);
      }
    } else {
      state.projects = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
      saveLocalState();
      renderProjects();
      renderAdminDashboard();
    }
  });

  onSnapshot(propCol, async (snap) => {
    if (snap.empty) {
      for (const pr of INITIAL_PROPERTIES) {
        await setDoc(doc(propCol, pr.id), pr);
      }
    } else {
      state.properties = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
      saveLocalState();
      renderProperties();
      renderAdminDashboard();
    }
  });

  onSnapshot(inqCol, (snap) => {
    state.inquiries = snap.docs
      .map((d) => ({ id: d.id, ...d.data() }))
      .sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
    saveLocalState();
    renderAdminDashboard();
  });
}

/* --------------------------------------------------------------------------
   3. RENDER FUNCTIONS (PROJECTS, PROPERTIES, SERVICES, ARCHITECTURE, ADMIN)
   -------------------------------------------------------------------------- */
function renderAll() {
  renderProjects();
  renderProperties();
  renderServices();
  renderArchitecture();
  renderAdminDashboard();
}

function renderProjects() {
  const grid = document.getElementById("projects-grid");
  if (!grid) return;

  const filtered = state.projects.filter((p) => {
    const matchesCat = state.projectFilter === "All" || p.category === state.projectFilter;
    const q = state.projectSearch.toLowerCase().trim();
    const matchesSearch =
      !q ||
      p.name.toLowerCase().includes(q) ||
      p.location.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q);
    return matchesCat && matchesSearch;
  });

  if (filtered.length === 0) {
    grid.innerHTML = `<p style="color:#9CA3AF; grid-column:1/-1; text-align:center; padding:40px 0;">No construction projects match your current filter.</p>`;
    return;
  }

  grid.innerHTML = filtered
    .map(
      (p) => `
    <article class="luxury-card">
      <div class="card-media">
        <img src="${p.image}" alt="${p.name}" loading="lazy" />
        <span class="card-badge-top">${p.category}</span>
        <span class="card-price-tag">${p.price}</span>
      </div>
      <div class="card-body">
        <div class="card-location">${p.location}</div>
        <h3 class="card-title">${p.name}</h3>
        <p class="card-excerpt">${p.description}</p>
        <div class="card-specs-bar">
          <div class="spec-cell">
            <span class="spec-k">Area</span>
            <span class="spec-v">${p.area}</span>
          </div>
          <div class="spec-cell">
            <span class="spec-k">Floors</span>
            <span class="spec-v">${p.floors} Floors</span>
          </div>
          <div class="spec-cell">
            <span class="spec-k">Capacity</span>
            <span class="spec-v">${p.rooms || "Custom"}</span>
          </div>
        </div>
        <div class="card-footer-actions">
          <button type="button" class="btn-outline-light btn-sm" data-view-project="${p.id}">Project Details</button>
          <button type="button" class="btn-gold-solid btn-sm" data-open-consultation="Project: ${p.name}">Consult</button>
        </div>
      </div>
    </article>
  `
    )
    .join("");
}

function renderProperties() {
  const grid = document.getElementById("properties-grid");
  if (!grid) return;

  const filtered = state.properties.filter((item) => {
    const matchesCat = state.propertyFilter === "All" || item.category === state.propertyFilter;
    const q = state.propertySearch.toLowerCase().trim();
    const matchesSearch =
      !q ||
      item.name.toLowerCase().includes(q) ||
      item.address.toLowerCase().includes(q) ||
      item.category.toLowerCase().includes(q);
    return matchesCat && matchesSearch;
  });

  if (filtered.length === 0) {
    grid.innerHTML = `<p style="color:#9CA3AF; grid-column:1/-1; text-align:center; padding:40px 0;">No properties match your search criteria.</p>`;
    return;
  }

  grid.innerHTML = filtered
    .map(
      (item) => `
    <article class="luxury-card">
      <div class="card-media">
        <img src="${item.image}" alt="${item.name}" loading="lazy" />
        <span class="card-badge-top">${item.category}</span>
        <span class="card-price-tag">${item.price}</span>
      </div>
      <div class="card-body">
        <div class="card-location">${item.address}</div>
        <h3 class="card-title">${item.name}</h3>
        <p class="card-excerpt">${item.description}</p>
        <div class="card-specs-bar">
          <div class="spec-cell">
            <span class="spec-k">Area</span>
            <span class="spec-v">${item.area}</span>
          </div>
          <div class="spec-cell">
            <span class="spec-k">Rooms</span>
            <span class="spec-v">${item.rooms} Rooms</span>
          </div>
          <div class="spec-cell">
            <span class="spec-k">Floors</span>
            <span class="spec-v">${item.floors} Floor${item.floors > 1 ? "s" : ""}</span>
          </div>
        </div>
        <div class="card-footer-actions">
          <button type="button" class="btn-gold-solid btn-sm" data-open-consultation="Property Order: ${item.name} (${item.price})">
            Order / Inquire Now
          </button>
        </div>
      </div>
    </article>
  `
    )
    .join("");
}

function renderServices() {
  const grid = document.getElementById("services-grid");
  if (!grid) return;

  grid.innerHTML = SERVICES_DATA.map(
    (s) => `
    <article class="service-card reveal-up in-view">
      <div class="service-img-wrap">
        <img src="${s.image}" alt="${s.title}" loading="lazy" />
        <span class="service-num">${s.num}</span>
      </div>
      <div class="service-body">
        <h3>${s.title}</h3>
        <p>${s.description}</p>
        <button type="button" class="service-link-btn" data-open-consultation="Service Inquiry: ${s.title}">
          Request Service →
        </button>
      </div>
    </article>
  `
  ).join("");
}

function renderArchitecture() {
  const grid = document.getElementById("architecture-grid");
  if (!grid) return;

  const filtered = ARCHITECTURE_GALLERY.filter(
    (a) => state.archFilter === "All" || a.category === state.archFilter
  );

  grid.innerHTML = filtered
    .map(
      (a) => `
    <div class="arch-item" data-lightbox-id="${a.id}">
      <img src="${a.image}" alt="${a.title}" loading="lazy" />
      <div class="arch-overlay">
        <span class="arch-cat-pill">${a.category}</span>
        <h4>${a.title}</h4>
      </div>
    </div>
  `
    )
    .join("");
}

/* --------------------------------------------------------------------------
   4. PROJECT DETAILS MODAL
   -------------------------------------------------------------------------- */
function openProjectDetails(projectId) {
  const project = state.projects.find((p) => p.id === projectId);
  if (!project) return;

  const gallery =
    project.gallery && project.gallery.length >= 3
      ? project.gallery
      : [project.image, INITIAL_PROJECTS[0].image, INITIAL_PROJECTS[5].image];

  const container = document.getElementById("project-detail-content");
  container.innerHTML = `
    <div class="pd-wrapper">
      <div class="pd-header">
        <span class="section-eyebrow">${project.category}</span>
        <h2 class="pd-title">${project.name}</h2>
        <div class="pd-meta-line">
          <span>📍 ${project.location}</span>
          <span>•</span>
          <span>Valuation: <strong>${project.price}</strong></span>
          <span>•</span>
          <span>Status: <strong>${project.stage || "Completed & Delivered"}</strong></span>
        </div>
      </div>

      <div class="pd-gallery">
        <div class="pd-main-img">
          <img id="pd-active-hero-img" src="${gallery[0]}" alt="${project.name}" />
        </div>
        <div class="pd-side-imgs">
          <img src="${gallery[1]}" alt="${project.name} View 2" onclick="document.getElementById('pd-active-hero-img').src=this.src" />
          <img src="${gallery[2]}" alt="${project.name} View 3" onclick="document.getElementById('pd-active-hero-img').src=this.src" />
        </div>
      </div>

      <div class="pd-info-grid">
        <div>
          <h4 style="font-family:var(--font-display); margin-bottom:10px; color:#D4AF37;">ARCHITECTURAL OVERVIEW</h4>
          <p style="color:#D1D5DB; font-size:0.96rem; line-height:1.75; margin-bottom:22px;">
            ${project.description}
          </p>
          <div class="pd-stage-card">
            <div style="display:flex; justify-content:space-between; font-size:0.84rem;">
              <span>Construction & Delivery Stage</span>
              <strong style="color:#D4AF37;">${project.stage || "Completed & Delivered"} (${project.progress || 100}%)</strong>
            </div>
            <div class="stage-bar">
              <div class="stage-fill" style="width:${project.progress || 100}%;"></div>
            </div>
          </div>
        </div>

        <div>
          <h4 style="font-family:var(--font-display); margin-bottom:10px; color:#D4AF37;">TECHNICAL SPECIFICATIONS</h4>
          <div class="pd-specs-table">
            <div class="pd-spec-box">
              <span class="spec-k">Total Built Area</span>
              <span class="spec-v">${project.area}</span>
            </div>
            <div class="pd-spec-box">
              <span class="spec-k">Elevation / Floors</span>
              <span class="spec-v">${project.floors} Floors</span>
            </div>
            <div class="pd-spec-box">
              <span class="spec-k">Rooms / Configuration</span>
              <span class="spec-v">${project.rooms || "Bespoke Layout"}</span>
            </div>
            <div class="pd-spec-box">
              <span class="spec-k">Project Valuation</span>
              <span class="spec-v">${project.price}</span>
            </div>
            <div class="pd-spec-box">
              <span class="spec-k">Location</span>
              <span class="spec-v">${project.location}</span>
            </div>
            <div class="pd-spec-box">
              <span class="spec-k">Structural Standard</span>
              <span class="spec-v">ISO 9001 • LEED Platinum</span>
            </div>
          </div>

          <button type="button" class="btn-gold-solid full-width-btn" data-open-consultation="Project Dossier: ${project.name}">
            Get Consultation on This Project
          </button>
        </div>
      </div>
    </div>
  `;

  document.getElementById("project-detail-modal").classList.add("open");
}

/* --------------------------------------------------------------------------
   5. CONSULTATION & ORDER MODAL (STRICTLY NAME & PHONE + EXACT CONFIRMATION)
   -------------------------------------------------------------------------- */
function openConsultationModal(contextLabel) {
  state.consultationContext = contextLabel || "General Executive Inquiry";
  document.getElementById("consult-context-label").textContent = state.consultationContext;

  const form = document.getElementById("consultation-form");
  form.reset();
  form.classList.remove("hidden");
  document.getElementById("name-error").textContent = "";
  document.getElementById("phone-error").textContent = "";
  document.getElementById("consult-success-box").classList.add("hidden");

  document.getElementById("consultation-modal").classList.add("open");
}

async function handleConsultationSubmit(e) {
  e.preventDefault();
  const nameInput = document.getElementById("client-name");
  const phoneInput = document.getElementById("client-phone");
  const nameErr = document.getElementById("name-error");
  const phoneErr = document.getElementById("phone-error");

  nameErr.textContent = "";
  phoneErr.textContent = "";

  const nameVal = nameInput.value.trim();
  const phoneVal = phoneInput.value.trim();
  let valid = true;

  if (nameVal.length < 2) {
    nameErr.textContent = "Please enter your valid full name.";
    valid = false;
  }

  const phoneDigits = phoneVal.replace(/[^\d]/g, "");
  if (phoneDigits.length < 7) {
    phoneErr.textContent = "Please enter a valid phone number (minimum 7 digits).";
    valid = false;
  }

  if (!valid) return;

  const newInquiry = {
    id: "inq-" + Date.now(),
    name: nameVal,
    phone: phoneVal,
    subject: state.consultationContext,
    status: "New Request",
    createdAt: Date.now(),
    dateFormatted: new Date().toLocaleString()
  };

  try {
    if (state.firebaseReady && state.db) {
      const inqCol = collection(state.db, "artifacts", state.appId, "public", "data", "inquiries");
      await addDoc(inqCol, newInquiry);
    } else {
      state.inquiries.unshift(newInquiry);
      saveLocalState();
      renderAdminDashboard();
    }
  } catch (err) {
    state.inquiries.unshift(newInquiry);
    saveLocalState();
    renderAdminDashboard();
  }

  document.getElementById("consultation-form").classList.add("hidden");
  document.getElementById("consult-success-box").classList.remove("hidden");
}

/* --------------------------------------------------------------------------
   6. PROTECTED ADMIN DASHBOARD (CRUD PROJECTS, PROPERTIES, PRICES, INQUIRIES)
   -------------------------------------------------------------------------- */
function renderAdminDashboard() {
  const kpiGrid = document.getElementById("admin-kpi-grid");
  if (!kpiGrid) return;

  const pendingInquiries = state.inquiries.filter((i) => i.status !== "Completed").length;

  kpiGrid.innerHTML = `
    <div class="kpi-card">
      <span>Total Construction Projects</span>
      <strong>${state.projects.length}</strong>
    </div>
    <div class="kpi-card">
      <span>Active Real Estate Listings</span>
      <strong>${state.properties.length}</strong>
    </div>
    <div class="kpi-card">
      <span>Total Client Requests</span>
      <strong>${state.inquiries.length}</strong>
    </div>
    <div class="kpi-card">
      <span>Pending Follow-Ups</span>
      <strong>${pendingInquiries}</strong>
    </div>
  `;

  document.getElementById("adm-proj-count").textContent = state.projects.length;
  document.getElementById("adm-prop-count").textContent = state.properties.length;
  document.getElementById("adm-inq-count").textContent = state.inquiries.length;

  // Render Admin Projects List
  const projList = document.getElementById("admin-projects-list");
  projList.innerHTML = state.projects
    .map(
      (p) => `
    <div class="admin-row-item">
      <div class="admin-row-info">
        <strong>${p.name}</strong>
        <span>${p.category} • ${p.location} • ${p.price}</span>
      </div>
      <div class="admin-row-actions">
        <button type="button" class="btn-edit-sm" data-adm-edit-proj="${p.id}">Edit</button>
        <button type="button" class="btn-danger-sm" data-adm-del-proj="${p.id}">Delete</button>
      </div>
    </div>
  `
    )
    .join("");

  // Render Admin Properties List with Inline Price Editor
  const propList = document.getElementById("admin-properties-list");
  propList.innerHTML = state.properties
    .map(
      (pr) => `
    <div class="admin-row-item">
      <div class="admin-row-info">
        <strong>${pr.name}</strong>
        <span>${pr.category} • ${pr.address}</span>
      </div>
      <div class="admin-row-actions">
        <input type="text" class="inline-price-input" id="price-input-${pr.id}" value="${pr.price}" aria-label="Edit price for ${pr.name}" />
        <button type="button" class="btn-edit-sm" data-adm-save-price="${pr.id}">Update Price</button>
        <button type="button" class="btn-danger-sm" data-adm-del-prop="${pr.id}">Delete</button>
      </div>
    </div>
  `
    )
    .join("");

  // Render Client Inquiries List
  const inqList = document.getElementById("admin-inquiries-list");
  if (state.inquiries.length === 0) {
    inqList.innerHTML = `<p style="color:#9CA3AF; padding:16px;">No client consultation requests submitted yet.</p>`;
  } else {
    inqList.innerHTML = state.inquiries
      .map(
        (inq) => `
      <div class="admin-row-item">
        <div class="admin-row-info">
          <strong>${inq.name} — ${inq.phone}</strong>
          <span>${inq.subject} • ${inq.dateFormatted || "Recent"}</span>
        </div>
        <div class="admin-row-actions">
          <select class="status-select" data-adm-inq-status="${inq.id}">
            <option value="New Request" ${inq.status === "New Request" ? "selected" : ""}>New Request</option>
            <option value="Contacted" ${inq.status === "Contacted" ? "selected" : ""}>Contacted</option>
            <option value="VIP Meeting Scheduled" ${inq.status === "VIP Meeting Scheduled" ? "selected" : ""}>VIP Meeting Scheduled</option>
            <option value="Completed" ${inq.status === "Completed" ? "selected" : ""}>Completed</option>
          </select>
        </div>
      </div>
    `
      )
      .join("");
  }
}

async function handleSaveProject(e) {
  e.preventDefault();
  const editId = document.getElementById("edit-project-id").value;
  const projectObj = {
    id: editId || "proj-" + Date.now(),
    name: document.getElementById("adm-proj-name").value.trim(),
    category: document.getElementById("adm-proj-cat").value,
    location: document.getElementById("adm-proj-loc").value.trim(),
    price: document.getElementById("adm-proj-price").value.trim(),
    area: document.getElementById("adm-proj-area").value.trim(),
    floors: Number(document.getElementById("adm-proj-floors").value) || 1,
    rooms: document.getElementById("adm-proj-rooms").value.trim() || "Custom Configuration",
    stage: document.getElementById("adm-proj-stage").value,
    progress: document.getElementById("adm-proj-stage").value === "Completed & Delivered" ? 100 : 75,
    image: document.getElementById("adm-proj-img").value.trim(),
    description: document.getElementById("adm-proj-desc").value.trim()
  };

  if (state.firebaseReady && state.db) {
    const ref = doc(state.db, "artifacts", state.appId, "public", "data", "projects", projectObj.id);
    await setDoc(ref, projectObj);
  } else {
    if (editId) {
      const idx = state.projects.findIndex((p) => p.id === editId);
      if (idx > -1) state.projects[idx] = projectObj;
    } else {
      state.projects.unshift(projectObj);
    }
    saveLocalState();
    renderProjects();
    renderAdminDashboard();
  }

  resetProjectForm();
}

function populateProjectEditForm(id) {
  const p = state.projects.find((item) => item.id === id);
  if (!p) return;
  document.getElementById("project-form-heading").textContent = "Edit Construction Project";
  document.getElementById("edit-project-id").value = p.id;
  document.getElementById("adm-proj-name").value = p.name;
  document.getElementById("adm-proj-cat").value = p.category;
  document.getElementById("adm-proj-loc").value = p.location;
  document.getElementById("adm-proj-price").value = p.price;
  document.getElementById("adm-proj-area").value = p.area;
  document.getElementById("adm-proj-floors").value = p.floors;
  document.getElementById("adm-proj-rooms").value = p.rooms || "";
  document.getElementById("adm-proj-stage").value = p.stage || "Completed & Delivered";
  document.getElementById("adm-proj-img").value = p.image;
  document.getElementById("adm-proj-desc").value = p.description;
  document.getElementById("cancel-edit-project").classList.remove("hidden");
}

function resetProjectForm() {
  document.getElementById("admin-add-project-form").reset();
  document.getElementById("edit-project-id").value = "";
  document.getElementById("project-form-heading").textContent = "Add New Construction Project";
  document.getElementById("cancel-edit-project").classList.add("hidden");
}

async function handleDeleteProject(id) {
  if (state.firebaseReady && state.db) {
    await deleteDoc(doc(state.db, "artifacts", state.appId, "public", "data", "projects", id));
  } else {
    state.projects = state.projects.filter((p) => p.id !== id);
    saveLocalState();
    renderProjects();
    renderAdminDashboard();
  }
}

async function handleAddProperty(e) {
  e.preventDefault();
  const propObj = {
    id: "prop-" + Date.now(),
    name: document.getElementById("adm-prop-name").value.trim(),
    category: document.getElementById("adm-prop-cat").value,
    price: document.getElementById("adm-prop-price").value.trim(),
    address: document.getElementById("adm-prop-addr").value.trim(),
    area: document.getElementById("adm-prop-area").value.trim(),
    rooms: Number(document.getElementById("adm-prop-rooms").value) || 3,
    floors: Number(document.getElementById("adm-prop-floors").value) || 1,
    image: document.getElementById("adm-prop-img").value.trim(),
    description: document.getElementById("adm-prop-desc").value.trim()
  };

  if (state.firebaseReady && state.db) {
    await setDoc(doc(state.db, "artifacts", state.appId, "public", "data", "properties", propObj.id), propObj);
  } else {
    state.properties.unshift(propObj);
    saveLocalState();
    renderProperties();
    renderAdminDashboard();
  }
  e.target.reset();
}

async function handleUpdatePropertyPrice(id) {
  const input = document.getElementById(`price-input-${id}`);
  if (!input) return;
  const newPrice = input.value.trim();
  if (!newPrice) return;

  if (state.firebaseReady && state.db) {
    await updateDoc(doc(state.db, "artifacts", state.appId, "public", "data", "properties", id), {
      price: newPrice
    });
  } else {
    const prop = state.properties.find((p) => p.id === id);
    if (prop) prop.price = newPrice;
    saveLocalState();
    renderProperties();
    renderAdminDashboard();
  }
}

async function handleDeleteProperty(id) {
  if (state.firebaseReady && state.db) {
    await deleteDoc(doc(state.db, "artifacts", state.appId, "public", "data", "properties", id));
  } else {
    state.properties = state.properties.filter((p) => p.id !== id);
    saveLocalState();
    renderProperties();
    renderAdminDashboard();
  }
}

async function handleUpdateInquiryStatus(id, newStatus) {
  if (state.firebaseReady && state.db) {
    await updateDoc(doc(state.db, "artifacts", state.appId, "public", "data", "inquiries", id), {
      status: newStatus
    });
  } else {
    const inq = state.inquiries.find((i) => i.id === id);
    if (inq) inq.status = newStatus;
    saveLocalState();
    renderAdminDashboard();
  }
}

/* --------------------------------------------------------------------------
   7. ANIMATIONS, SCROLL OBSERVERS & EVENT WIRING
   -------------------------------------------------------------------------- */
function initScrollEffects() {
  const header = document.getElementById("main-header");
  const parallaxBg = document.getElementById("hero-parallax-bg");

  window.addEventListener(
    "scroll",
    () => {
      const scrollY = window.scrollY;
      if (scrollY > 50) {
        header.classList.add("scrolled");
      } else {
        header.classList.remove("scrolled");
      }
      if (parallaxBg && scrollY < 900) {
        parallaxBg.style.transform = `scale(1.05) translateY(${scrollY * 0.14}px)`;
      }
    },
    { passive: true }
  );

  // Reveal elements on scroll
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in-view");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  document.querySelectorAll(".reveal-up").forEach((el) => revealObserver.observe(el));

  // Animated Counters in About Section
  let countersStarted = false;
  const statsSection = document.getElementById("stats-counter-section");
  if (statsSection) {
    const statsObserver = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !countersStarted) {
          countersStarted = true;
          document.querySelectorAll(".stat-number").forEach((counter) => {
            const target = Number(counter.dataset.target);
            const suffix = counter.dataset.suffix || "";
            let current = 0;
            const step = Math.max(1, Math.ceil(target / 45));
            const timer = setInterval(() => {
              current += step;
              if (current >= target) {
                current = target;
                clearInterval(timer);
              }
              counter.textContent = current + suffix;
            }, 32);
          });
        }
      },
      { threshold: 0.3 }
    );
    statsObserver.observe(statsSection);
  }
}

function bindEvents() {
  // Mobile Menu Toggle
  const mobileToggle = document.getElementById("mobile-menu-toggle");
  const mobileDrawer = document.getElementById("mobile-drawer");
  mobileToggle.addEventListener("click", () => {
    mobileDrawer.classList.toggle("open");
  });

  document.querySelectorAll(".mobile-link").forEach((link) => {
    link.addEventListener("click", () => mobileDrawer.classList.remove("open"));
  });

  // Project Filter & Search
  document.getElementById("project-filter-tabs").addEventListener("click", (e) => {
    const btn = e.target.closest("[data-filter]");
    if (!btn) return;
    document.querySelectorAll("#project-filter-tabs .filter-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    state.projectFilter = btn.dataset.filter;
    renderProjects();
  });

  document.getElementById("project-search-input").addEventListener("input", (e) => {
    state.projectSearch = e.target.value;
    renderProjects();
  });

  // Property Filter & Search
  document.getElementById("property-filter-tabs").addEventListener("click", (e) => {
    const btn = e.target.closest("[data-prop-filter]");
    if (!btn) return;
    document.querySelectorAll("#property-filter-tabs .filter-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    state.propertyFilter = btn.dataset.propFilter;
    renderProperties();
  });

  document.getElementById("property-search-input").addEventListener("input", (e) => {
    state.propertySearch = e.target.value;
    renderProperties();
  });

  // Architecture Gallery Filter
  document.getElementById("arch-filter-tabs").addEventListener("click", (e) => {
    const btn = e.target.closest("[data-arch-filter]");
    if (!btn) return;
    document.querySelectorAll("#arch-filter-tabs .filter-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    state.archFilter = btn.dataset.archFilter;
    renderArchitecture();
  });

  // Global Delegated Clicks (Consultations, Project Details, Lightbox, Admin Actions)
  document.addEventListener("click", (e) => {
    // Open Consultation / Order Modal
    const consultBtn = e.target.closest("[data-open-consultation]");
    if (consultBtn) {
      mobileDrawer.classList.remove("open");
      openConsultationModal(consultBtn.dataset.openConsultation);
      return;
    }

    // View Project Details
    const projDetailBtn = e.target.closest("[data-view-project]");
    if (projDetailBtn) {
      openProjectDetails(projDetailBtn.dataset.viewProject);
      return;
    }

    // Architecture Lightbox
    const archItem = e.target.closest("[data-lightbox-id]");
    if (archItem) {
      const item = ARCHITECTURE_GALLERY.find((a) => a.id === archItem.dataset.lightboxId);
      if (item) {
        document.getElementById("lightbox-img").src = item.image;
        document.getElementById("lightbox-cat").textContent = item.category;
        document.getElementById("lightbox-title").textContent = item.title;
        document.getElementById("lightbox-desc").textContent = item.description;
        document.getElementById("lightbox-modal").classList.add("open");
      }
      return;
    }

    // Admin CRUD Actions
    const editProjBtn = e.target.closest("[data-adm-edit-proj]");
    if (editProjBtn) {
      populateProjectEditForm(editProjBtn.dataset.admEditProj);
      return;
    }

    const delProjBtn = e.target.closest("[data-adm-del-proj]");
    if (delProjBtn) {
      handleDeleteProject(delProjBtn.dataset.admDelProj);
      return;
    }

    const savePriceBtn = e.target.closest("[data-adm-save-price]");
    if (savePriceBtn) {
      handleUpdatePropertyPrice(savePriceBtn.dataset.admSavePrice);
      savePriceBtn.textContent = "Saved ✓";
      setTimeout(() => (savePriceBtn.textContent = "Update Price"), 1500);
      return;
    }

    const delPropBtn = e.target.closest("[data-adm-del-prop]");
    if (delPropBtn) {
      handleDeleteProperty(delPropBtn.dataset.admDelProp);
      return;
    }
  });

  // Admin Inquiry Status Select Change
  document.addEventListener("change", (e) => {
    const statusSel = e.target.closest("[data-adm-inq-status]");
    if (statusSel) {
      handleUpdateInquiryStatus(statusSel.dataset.admInqStatus, statusSel.value);
    }
  });

  // Consultation Form Submission
  document.getElementById("consultation-form").addEventListener("submit", handleConsultationSubmit);

  // Modal Close Buttons
  document.getElementById("close-project-modal").addEventListener("click", () => {
    document.getElementById("project-detail-modal").classList.remove("open");
  });
  document.getElementById("close-consult-modal").addEventListener("click", () => {
    document.getElementById("consultation-modal").classList.remove("open");
  });
  document.getElementById("close-lightbox-modal").addEventListener("click", () => {
    document.getElementById("lightbox-modal").classList.remove("open");
  });
  document.getElementById("close-admin-modal").addEventListener("click", () => {
    document.getElementById("admin-modal").classList.remove("open");
  });

  // Close Modals on Backdrop Click
  document.querySelectorAll(".modal-backdrop").forEach((backdrop) => {
    backdrop.addEventListener("click", (e) => {
      if (e.target === backdrop) backdrop.classList.remove("open");
    });
  });

  // Admin Portal Triggers & Authentication
  const openAdminModal = () => {
    document.getElementById("admin-modal").classList.add("open");
    if (state.isAdminAuthenticated) {
      document.getElementById("admin-login-view").classList.add("hidden");
      document.getElementById("admin-dashboard-view").classList.remove("hidden");
      renderAdminDashboard();
    } else {
      document.getElementById("admin-login-view").classList.remove("hidden");
      document.getElementById("admin-dashboard-view").classList.add("hidden");
    }
  };

  document.getElementById("open-admin-btn").addEventListener("click", openAdminModal);
  document.getElementById("footer-admin-btn").addEventListener("click", openAdminModal);

  document.getElementById("admin-login-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const pass = document.getElementById("admin-passcode").value.trim();
    const errEl = document.getElementById("admin-auth-error");
    if (pass === "EMPIRE2026") {
      state.isAdminAuthenticated = true;
      errEl.textContent = "";
      document.getElementById("admin-login-view").classList.add("hidden");
      document.getElementById("admin-dashboard-view").classList.remove("hidden");
      renderAdminDashboard();
    } else {
      errEl.textContent = "Invalid Executive Passcode. Use EMPIRE2026.";
    }
  });

  document.getElementById("admin-logout-btn").addEventListener("click", () => {
    state.isAdminAuthenticated = false;
    document.getElementById("admin-passcode").value = "";
    document.getElementById("admin-dashboard-view").classList.add("hidden");
    document.getElementById("admin-login-view").classList.remove("hidden");
  });

  // Admin Tabs Switcher
  document.querySelectorAll(".admin-tab-btn").forEach((tabBtn) => {
    tabBtn.addEventListener("click", () => {
      document.querySelectorAll(".admin-tab-btn").forEach((b) => b.classList.remove("active"));
      document.querySelectorAll(".admin-tab-panel").forEach((p) => p.classList.remove("active"));
      tabBtn.classList.add("active");
      document.getElementById(tabBtn.dataset.adminTab).classList.add("active");
    });
  });

  // Admin Forms
  document.getElementById("admin-add-project-form").addEventListener("submit", handleSaveProject);
  document.getElementById("cancel-edit-project").addEventListener("click", resetProjectForm);
  document.getElementById("admin-add-property-form").addEventListener("submit", handleAddProperty);
}

/* --------------------------------------------------------------------------
   8. BOOTSTRAP APPLICATION
   -------------------------------------------------------------------------- */
window.addEventListener("DOMContentLoaded", () => {
  initScrollEffects();
  bindEvents();
  initBackend();

  setTimeout(() => {
    const preloader = document.getElementById("empire-preloader");
    if (preloader) preloader.classList.add("fade-out");
  }, 1150);
});