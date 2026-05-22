export interface Review {
  id: string;
  name: string;
  rating: number;
  date: string;
  comment: string;
}

export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  category: 'chronograph' | 'classic' | 'active' | 'automatic' | 'minimalist' | 'watches';
  description: string;
  longDescription: string;
  images: string[];
  rating: number;
  specs: Record<string, string>;
  stock: number;
  isNew?: boolean;
  features: string[];
  reviews: Review[];
}

export const products: Product[] = [
  {
    id: 'aura-chrono-onyx',
    name: 'Aura Chronograph Onyx',
    price: 289,
    originalPrice: 349,
    category: 'chronograph',
    description: 'An elegant, matte-black chronograph watch with steel mesh band and mineral crystal glass.',
    longDescription: 'Engineered for precision and styled for the modern aesthete, the Chronograph Onyx features a 42mm matte-black stainless steel case, an ultra-reliable Japanese Quartz movement, and a custom steel mesh strap. Its triple-dial chronograph and calendar sub-dials provide optimal functionality while preserving a highly refined profile.',
    images: [
      'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?w=800&auto=format&fit=crop&q=80'
    ],
    rating: 4.8,
    isNew: true,
    stock: 12,
    features: [
      'Premium Japanese Quartz Movement',
      '316L Stainless Steel Case (42mm)',
      '5 ATM Water Resistance (50m)',
      'Scratch-resistant Mineral Crystal Glass',
      'Interchangeable Quick-Release Mesh Band'
    ],
    specs: {
      'Case Diameter': '42mm',
      'Case Thickness': '9.5mm',
      'Strap Width': '20mm',
      'Glass Type': 'Mineral Crystal',
      'Movement': 'Miyota Japanese Quartz',
      'Water Resistance': '5 ATM / 50 meters',
      'Warranty': '2 Year Limited Warranty'
    },
    reviews: [
      { id: '1', name: 'Alexander M.', rating: 5, date: 'May 12, 2026', comment: 'Extremely sleek. The matte finish doesn’t scratch easily. Received countless compliments already.' },
      { id: '2', name: 'Sophia R.', rating: 4, date: 'April 28, 2026', comment: 'Looks beautiful and keeps perfect time. The mesh strap took a few minutes to adjust, but fits perfectly now.' }
    ]
  },
  {
    id: 'aura-classic-gold',
    name: 'Aura Classic Gold',
    price: 245,
    category: 'classic',
    description: 'A timeless silhouette combining a polished gold case with a rich Italian brown leather strap.',
    longDescription: 'Inspired by mid-century luxury, the Classic Gold watch matches a polished 40mm 18k gold-plated case with a hand-stitched, vegetable-tanned Italian leather band. The clean white dial is detailed with minimalist indices and custom hands, offering a subtle nod to traditional watchmaking designed to age beautifully.',
    images: [
      '/classic_gold_watch.png',
      '/classic_gold_watch_detail.png'
    ],
    rating: 4.9,
    stock: 8,
    features: [
      '18k Gold-Plated Stainless Steel Case (40mm)',
      'Vegetable-Tanned Genuine Italian Leather Band',
      'Citizen Miyota Quartz Movement',
      'Ultra-thin 7.5mm case profile',
      'Splash-resistant 3 ATM'
    ],
    specs: {
      'Case Diameter': '40mm',
      'Case Thickness': '7.5mm',
      'Strap Width': '20mm',
      'Band Material': 'Genuine Italian Leather',
      'Movement': 'Citizen Miyota Quartz',
      'Water Resistance': '3 ATM',
      'Warranty': '2 Year Limited Warranty'
    },
    reviews: [
      { id: '1', name: 'Daniel K.', rating: 5, date: 'May 18, 2026', comment: 'Absolutely perfect classic look. The leather strap is extremely high quality and softened up nicely after a few days.' },
      { id: '2', name: 'Elena V.', rating: 5, date: 'May 02, 2026', comment: 'A stunning watch. The gold plating is very premium and doesn’t look brassy or cheap. Best watch at this price point.' }
    ]
  },
  {
    id: 'aura-voyager-silver',
    name: 'Aura Voyager Silver',
    price: 199,
    originalPrice: 225,
    category: 'active',
    description: 'Brushed titanium casing, pure white dial, and a flexible sand-colored canvas active band.',
    longDescription: 'Built for daily exploration, the Voyager Silver watch has a robust, brushed-finish titanium alloy case. Lightweight yet incredibly durable, it houses a high-accuracy movement with a bold dial layout. Styled with a sand-toned utility canvas band lined with soft nubuck leather for all-day comfort.',
    images: [
      'https://images.unsplash.com/photo-1542496658-e33a6d0d50f6?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?w=800&auto=format&fit=crop&q=80'
    ],
    rating: 4.6,
    stock: 15,
    features: [
      'Solid Brushed Titanium Alloy Case (41mm)',
      'Weather-resistant Canvas Band with Nubuck Backing',
      'High-Luminescence Dial Indices',
      '5 ATM Water Resistance',
      'Double-domed anti-reflective mineral lens'
    ],
    specs: {
      'Case Diameter': '41mm',
      'Case Thickness': '8.8mm',
      'Strap Width': '20mm',
      'Case Material': 'Solid Titanium Alloy',
      'Movement': 'Japanese Quartz',
      'Water Resistance': '5 ATM',
      'Warranty': '2 Year Limited Warranty'
    },
    reviews: [
      { id: '1', name: 'Marcus L.', rating: 4, date: 'April 15, 2026', comment: 'Extremely lightweight watch. Canvas strap is very durable and holds up well to rain and outdoor activities.' }
    ]
  },
  {
    id: 'aura-solis-rose',
    name: 'Aura Solis Rose',
    price: 220,
    originalPrice: 240,
    category: 'minimalist',
    description: 'An elegant 36mm rose gold case paired with a textured cream leather strap and minimalist dial.',
    longDescription: 'Designed with classic proportions, the Solis Rose is a delicate 36mm watch featuring an ultra-slim 6.8mm case profile. A polished rose-gold plated case encloses an eggshell-white sandblasted dial, adorned with slim rose-gold hands and markers. Configured with a premium cream-colored grain leather band.',
    images: [
      'https://images.unsplash.com/photo-1612817288484-6f916006741a?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1539874754764-5a96559165b0?w=800&auto=format&fit=crop&q=80'
    ],
    rating: 4.7,
    stock: 9,
    features: [
      '316L Stainless Steel Case in Rose Gold (36mm)',
      'Genuine Grain Leather Strap in Cream',
      'Ultra-Slim 6.8mm profile',
      'Citizen Miyota Quartz Movement',
      'Sapphire Coated Hardened Crystal'
    ],
    specs: {
      'Case Diameter': '36mm',
      'Case Thickness': '6.8mm',
      'Strap Width': '18mm',
      'Movement': 'Miyota Japanese Quartz',
      'Case Plating': 'Rose Gold PVD',
      'Water Resistance': '3 ATM',
      'Warranty': '2 Year Limited Warranty'
    },
    reviews: [
      { id: '1', name: 'Isabella C.', rating: 5, date: 'April 22, 2026', comment: 'Beautifully feminine, minimalist, and sits very flat on the wrist. The strap color is stunning in person.' }
    ]
  },
  {
    id: 'aura-eclipse-automatic',
    name: 'Aura Eclipse Automatic',
    price: 450,
    category: 'automatic',
    description: 'An exquisite, skeleton-dial automatic timepiece showcasing the intricate mechanical movement within.',
    longDescription: 'A celebration of traditional horology, the Eclipse Automatic features a 42mm polished steel case with an open-heart skeleton dial. The Japanese self-winding caliber is visible from both the dial and the exhibition caseback, capturing the relentless beauty of mechanics. Accompanied by a premium black embossed leather strap.',
    images: [
      '/eclipse_automatic.png',
      '/eclipse_automatic_detail.png'
    ],
    rating: 4.9,
    stock: 6,
    features: [
      'Japanese Self-Winding Automatic Movement',
      'Open-Heart Exhibition Dial & Caseback',
      '316L Stainless Steel Case (42mm)',
      'Premium Embossed Genuine Leather Strap',
      '5 ATM Water Resistance (50m)'
    ],
    specs: {
      'Case Diameter': '42mm',
      'Case Thickness': '12.5mm',
      'Strap Width': '22mm',
      'Movement': 'Japanese Automatic (Self-Winding)',
      'Power Reserve': '42 Hours',
      'Glass Type': 'Scratch-Resistant Sapphire Crystal',
      'Water Resistance': '5 ATM',
      'Warranty': '2 Year Limited Warranty'
    },
    reviews: [
      { id: '1', name: 'Oliver H.', rating: 5, date: 'May 15, 2026', comment: 'The open-heart dial is mesmerizing. Holds power reserve nicely and looks incredibly sophisticated.' }
    ]
  },
  {
    id: 'aura-heritage-gmt',
    name: 'Aura Heritage GMT',
    price: 320,
    category: 'classic',
    description: 'A bold, dual-time timepiece featuring an iconic red-and-blue bezel and a robust stainless steel link bracelet.',
    longDescription: 'Designed for the global traveler, the Heritage GMT features an independent 24-hour hand and a bidirectional rotating bezel in iconic deep red and navy blue. Its brushed stainless steel casing is fitted with a solid oyster-style steel link bracelet, making it a robust yet sophisticated statement piece for any destination.',
    images: [
      '/heritage_gmt.png',
      '/heritage_gmt_detail.png'
    ],
    rating: 4.8,
    stock: 10,
    features: [
      'Dual-Time GMT Movement with Independent 24-Hour Hand',
      'Iconic Bidirectional Red/Blue Bezel (Pepsi)',
      'Brushed 316L Stainless Steel Case (40mm)',
      'Solid Oyster-Style Steel Link Bracelet',
      '10 ATM Water Resistance (100m)'
    ],
    specs: {
      'Case Diameter': '40mm',
      'Case Thickness': '11.8mm',
      'Strap Width': '20mm',
      'Movement': 'High-Accuracy Quartz GMT',
      'Bezel': 'Bidirectional Rotating Aluminum',
      'Glass Type': 'Hardened Mineral Crystal with Cyclops Lens',
      'Water Resistance': '10 ATM / 100 meters',
      'Warranty': '2 Year Limited Warranty'
    },
    reviews: [
      { id: '1', name: 'Marcus G.', rating: 5, date: 'May 10, 2026', comment: 'Stunning GMT. The bezel colors are deep and rich. Bracelet feels solid and comfortable.' }
    ]
  },
  {
    id: 'aura-vanguard-carbon',
    name: 'Aura Vanguard Carbon',
    price: 380,
    category: 'active',
    description: 'A high-performance sports watch crafted from ultra-lightweight forged carbon with a hybrid rubber-canvas strap.',
    longDescription: 'Engineered with cutting-edge materials, the Vanguard Carbon is built around a forged carbon fiber composite case—incredibly lightweight, scratch-resistant, and visually unique. With a stealth matte-black dial, bright orange accents, and a hybrid vulcanized rubber and canvas strap, it is the ultimate expression of modern sports luxury.',
    images: [
      '/vanguard_carbon.png',
      '/vanguard_carbon_detail.png'
    ],
    rating: 4.7,
    stock: 8,
    features: [
      'Lightweight Forged Carbon Composite Case (43mm)',
      'Scratch-Resistant Sapphire Crystal Lens',
      'High-Luminescence Hands and Indices',
      'Hybrid Vulcanized Rubber & Canvas Strap',
      '10 ATM Water Resistance (100m)'
    ],
    specs: {
      'Case Diameter': '43mm',
      'Case Thickness': '13.2mm',
      'Strap Width': '22mm',
      'Case Material': 'Forged Carbon Fiber',
      'Movement': 'Precision Swiss Quartz',
      'Water Resistance': '10 ATM / 100 meters',
      'Warranty': '2 Year Limited Warranty'
    },
    reviews: [
      { id: '1', name: 'Tyler D.', rating: 5, date: 'May 14, 2026', comment: 'Feels like nothing on the wrist but is tough as nails. The forged carbon pattern looks incredible and unique on each piece.' }
    ]
  },
  {
    id: 'aura-stella-diamond',
    name: 'Aura Stella Diamond',
    price: 299,
    category: 'minimalist',
    description: 'An elegant, slim-profile watch featuring a radiant mother-of-pearl dial and handset diamond hour markers.',
    longDescription: 'The Stella Diamond is a masterclass in understated elegance. Combining a slim 34mm gold-plated case with a shimmering natural mother-of-pearl dial, its minimalist aesthetic is elevated by twelve delicate, hand-set diamond indices. Complete with an ultra-soft nude saffiano leather strap.',
    images: [
      '/stella_diamond.png',
      '/stella_diamond_detail.png'
    ],
    rating: 4.9,
    stock: 12,
    features: [
      'Natural Shimmering Mother-of-Pearl Dial',
      '12 Hand-Set Diamond Hour Markers',
      'Slim 18k Gold-Plated Case (34mm)',
      'Premium Nude Saffiano Leather Strap',
      '3 ATM Water Resistance'
    ],
    specs: {
      'Case Diameter': '34mm',
      'Case Thickness': '6.2mm',
      'Strap Width': '16mm',
      'Movement': 'Ultra-Thin Citizen Miyota Quartz',
      'Indices': '12 Hand-Set Genuine Diamonds',
      'Strap Material': 'Saffiano Leather',
      'Water Resistance': '3 ATM',
      'Warranty': '2 Year Limited Warranty'
    },
    reviews: [
      { id: '1', name: 'Sophia L.', rating: 5, date: 'May 19, 2026', comment: 'So elegant. The mother-of-pearl has beautiful colors when it catches the light. A perfect dress watch.' }
    ]
  },
  {
    id: 'aura-zenith-tourbillon',
    name: 'Aura Zenith Tourbillon',
    price: 850,
    category: 'automatic',
    description: 'An ultra-premium, high-complication watch featuring an exquisite skeleton dial and a functioning tourbillon carriage.',
    longDescription: 'Representing the pinnacle of horological artistry, the Aura Zenith Tourbillon is powered by a high-complication mechanical movement. It features a stunning skeleton dial showcasing the rotating tourbillon carriage at 6 o\'clock. Built within a polished 316L stainless steel case and finished with a hand-stitched premium black alligator leather strap.',
    images: [
      '/zenith_tourbillon.png',
      '/zenith_tourbillon_detail.png'
    ],
    rating: 5.0,
    stock: 3,
    isNew: true,
    features: [
      'Premium Mechanical Tourbillon Movement (Manual Winding)',
      'Exquisite Skeleton Dial & Exhibition Caseback',
      '316L Stainless Steel Case (42mm)',
      'Hand-Stitched Genuine Black Alligator Leather Strap',
      '5 ATM Water Resistance (50m)'
    ],
    specs: {
      'Case Diameter': '42mm',
      'Case Thickness': '12.8mm',
      'Strap Width': '22mm',
      'Movement': 'High-Complication Manual Tourbillon',
      'Power Reserve': '48 Hours',
      'Glass Type': 'Scratch-Resistant Sapphire Crystal',
      'Water Resistance': '5 ATM',
      'Warranty': '3 Year Limited Warranty'
    },
    reviews: [
      { id: '1', name: 'Julian R.', rating: 5, date: 'May 20, 2026', comment: 'An absolute masterpiece. The tourbillon movement is mesmerizing to watch and the build quality matches watches at ten times the price.' }
    ]
  },
  {
    id: 'aura-stealth-operator',
    name: 'Aura Stealth Operator',
    price: 340,
    category: 'active',
    description: 'A rugged, tactical timepiece styled with a matte black ceramic case, tritium illuminated indices, and a heavy-duty green canvas strap.',
    longDescription: 'Engineered for maximum stealth and durability under the harshest conditions, the Stealth Operator features a matte black ceramic-coated case. Its dial is equipped with self-illuminating tritium gas tubes for unmatched low-light legibility. Accompanied by a military-grade green canvas utility strap.',
    images: [
      '/stealth_operator.png',
      '/stealth_operator_detail.png'
    ],
    rating: 4.8,
    stock: 14,
    features: [
      'Matte Black Ceramic-Coated Stainless Steel Case (42mm)',
      'Self-Illuminating Tritium Gas Tubes on Hands & Indices',
      'High-Accuracy Swiss Quartz Movement',
      'Military-Grade Green Canvas Utility Strap',
      '10 ATM Water Resistance (100m)'
    ],
    specs: {
      'Case Diameter': '42mm',
      'Case Thickness': '11.5mm',
      'Strap Width': '22mm',
      'Case Material': 'Ceramic-Coated 316L Stainless Steel',
      'Movement': 'High-Accuracy Swiss Quartz',
      'Illumination': 'Tritium T25 Gas Tubes',
      'Water Resistance': '10 ATM / 100 meters',
      'Warranty': '2 Year Limited Warranty'
    },
    reviews: [
      { id: '1', name: 'Nathan B.', rating: 5, date: 'May 21, 2026', comment: 'Incredibly tough watch. The tritium glow is constant and perfect in pitch black. The ceramic coat is completely scratch-proof so far.' }
    ]
  }
];
