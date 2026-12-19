export interface SeedProduct {
  id: string;
  title: string;
  slug: string;
  sku: string;
  category: string;
  subCategory?: string;
  summary: string;
  description: string;
  targetAnimals: string[];
  isFeatured: boolean;
  isBestSeller: boolean;
  image: string;
  images?: string[];
  variantMrps?: Record<string, string>;
  videoUrl?: string;
  variants: string[];
  benefits: string[];
  ingredients: { name: string; quantity: string }[];
  dosage: string;
  diseases: string[];
  mrp?: string;
  storageInfo?: string;
}

export interface SeedReview {
  id: string;
  productId: string;
  reviewerName: string;
  location: string;
  animalType: string;
  rating: number;
  comment: string;
  verified: boolean;
  status: 'APPROVED' | 'PENDING' | 'HIDDEN';
  createdAt: string;
}

export interface SeedDisease {
  id: string;
  name: string;
  slug: string;
  summary: string;
  symptoms: string;
  category: string;
  targetAnimals: string[];
}

export interface SeedDealer {
  id: string;
  firmName: string;
  contactName: string;
  phone: string;
  email: string;
  district: string;
  state: string;
  address: string;
  status: string;
}

export interface SeedBlog {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  coverImage: string;
  category: string;
  date: string;
}

export const COMPANY_DETAILS = {
  name: 'ANIMEX ANIMAL HEALTH CARE PRIVATE LIMITED',
  cin: 'U46497PN2026PTC256177',
  incorporationDate: '26 May 2026',
  roc: 'ROC Pune',
  classOfCompany: 'Private Non-Government Company',
  activity: 'Wholesale of pharmaceutical and medical goods',
  authorisedCapital: '₹5,00,000',
  paidUpCapital: '₹1,00,000',
  tagline: 'Healthy Animals... Prosperous Farms!',
  address: '0208/RVN Havaldar Mala, Bahadurpur, Kopargaon Jawalke, Dist. Ahmednagar - 423605, Maharashtra, India',
  phone: '8999323908',
  tollFree: '+91 8999323908',
  email: 'animexanimalhealthcare@gmail.com',
  gstin: '',
  signatoryName: 'Karan Vijay Rahane',
  signatoryDesignation: 'Director — Sales & Supply',
  announcement: 'GMP & ISO 9001:2015 Veterinary Formulations — Direct Supply Across Maharashtra & Pan-India!',
  companyVideoUrl: '/videos/animex-company-showcase.mp4',
  companyVideoTitle: 'Inside ANIMEX: Quality Labs, Formulations & Farm Walkthroughs',
  companyVideos: [
    {
      id: 'vid-1',
      title: 'Dairy Herd Vitality & CALCIMEX-GOLD Nutrition',
      caption: 'Supporting lactating dairy cows & buffaloes with liquid calcium and bio-available phosphorus.',
      badge: 'Dairy Yield',
      url: '/videos/animex-company-showcase.mp4',
      poster: '/images/calcimex-gold.jpg',
    },
    {
      id: 'vid-2',
      title: 'Liquid Tonic & Hepatic Bio-Assay Verification',
      caption: 'Controlled formulation consistency checks for oral calcium, liver tonics & herbal solutions.',
      badge: 'Quality Lab',
      url: '/videos/liquid-formulation-assay.mp4',
      poster: '/images/gallery/liquid-assay.jpg',
    },
    {
      id: 'vid-3',
      title: 'Microscopic Screening & GMP Batch Control',
      caption: 'Raw material purity screening and chelated mineral ratio verification before bottling.',
      badge: 'GMP Standards',
      url: '/videos/quality-control-lab.mp4',
      poster: '/images/gallery/lab-assay.jpg',
    },
    {
      id: 'vid-4',
      title: 'Pasture Herd Management & Chelated Minerals',
      caption: 'Improving daily milk FAT, SNF, reproductive regularity and immunity with MILKYMEX-DS.',
      badge: 'Farm Advisory',
      url: '/videos/dairy-cow-nutrition.mp4',
      poster: '/images/gallery/dairy-herd.jpg',
    },
    {
      id: 'vid-5',
      title: 'Dairy Barn Metabolic & Post-Calving Care',
      caption: 'Preventing hypocalcemia (Milk Fever) and supporting rapid post-partum lactation recovery.',
      badge: 'Clinical Care',
      url: '/videos/cattle-farm-herd.mp4',
      poster: '/images/gallery/dairy-cattle.jpg',
    },
    {
      id: 'vid-6',
      title: 'Goat & Sheep Rumen Health & Growth Support',
      caption: 'Enhancing appetite, digestion and healthy weight gain across small ruminant farms.',
      badge: 'Goat & Sheep',
      url: '/videos/goat-sheep-health.mp4',
      poster: '/images/gallery/goat-farm.jpg',
    },
  ],
  socialLinks: {
    googleMapsUrl: 'https://www.google.com/maps/search/?api=1&query=Bahadurpur+Kopargaon+Ahmednagar+Maharashtra+423605',
    instagram: 'https://www.instagram.com/animexanimalhealthcare',
    facebook: 'https://www.facebook.com/animexanimalhealthcare',
    youtube: 'https://www.youtube.com/@animexanimalhealthcare',
  },
  aboutGallery: [
    {
      id: 'gal-1',
      title: 'Flagship Veterinary Formulations — Kopargaon',
      caption: 'Standardized liquid calcium, oral gel, liver tonics & chelated mineral packs.',
      badge: 'Product Line',
      image: '/images/calcimex-gold.jpg',
    },
    {
      id: 'gal-2',
      title: 'Microscopic Screening & GMP Control',
      caption: 'Hygienic ingredient testing and sealed batch-coded veterinary production.',
      badge: 'Manufacturing',
      image: '/images/gallery/manufacturing-lab.jpg',
    },
    {
      id: 'gal-3',
      title: 'Quality Control & Bio-Assay Lab',
      caption: 'Liquid potency, trace mineral chelation, and shelf-stability verification.',
      badge: 'Quality Lab',
      image: '/images/gallery/lab-assay.jpg',
    },
    {
      id: 'gal-4',
      title: 'Maharashtra Dairy Field Advisory',
      caption: 'Direct farm visits & pasture dairy nutrition guidance across Maharashtra.',
      badge: 'Field Support',
      image: '/images/gallery/dairy-herd.jpg',
    },
    {
      id: 'gal-5',
      title: 'High-Yield Herd Nutrition Trials',
      caption: 'Field monitoring for milk FAT, SNF, post-calving strength & conception rates.',
      badge: 'Field Trials',
      image: '/images/gallery/dairy-cattle.jpg',
    },
    {
      id: 'gal-6',
      title: 'Regional Stockist & Cold-Dry Dispatch',
      caption: 'Inventory-checked storage and rapid 2–5 day distributor fulfillment across India.',
      badge: 'Logistics Hub',
      image: '/images/gallery/warehouse-dispatch.jpg',
    },
  ],
  directors: [
    { name: 'Karan Vijay Rahane', din: '11743258', designation: 'Director', dateOfAppointment: '26-05-2026' },
    { name: 'Pratik Haridas Rahane', din: '11743257', designation: 'Director', dateOfAppointment: '26-05-2026' }
  ],
  certifications: ['GMP CERTIFIED', 'ISO 9001:2015 CERTIFIED', 'ROC PUNE REGISTERED']
};

export const CATEGORIES = [
  {
    id: 'cat-1',
    name: 'Calcium Supplements',
    slug: 'calcium-supplements',
    icon: 'Droplet',
    subCategories: ['Liquid Oral Calcium', 'Oral Calcium Gel', 'Calcium & Vitamin Bolus']
  },
  {
    id: 'cat-2',
    name: 'Rumen & Gut Health',
    slug: 'rumen-gut-health',
    icon: 'ShieldCheck',
    subCategories: ['Digestive & Rumenotoric Liquid', 'Probiotic & Digestive Bolus']
  },
  {
    id: 'cat-3',
    name: 'Liver Tonics',
    slug: 'liver-tonics',
    icon: 'Activity',
    subCategories: ['Herbal Liver Tonic']
  },
  {
    id: 'cat-4',
    name: 'Mineral Mixtures',
    slug: 'mineral-mixtures',
    icon: 'Sparkles',
    subCategories: ['Chelated Mineral Powder', 'Hoof & Coat Supplements']
  },
  {
    id: 'cat-5',
    name: 'Uterine & Fertility Boosters',
    slug: 'uterine-fertility',
    icon: 'Heart',
    subCategories: ['Uterine Cleanser & Restorative', 'Heat Induction & Fertility']
  },
  {
    id: 'cat-6',
    name: 'Udder & Mastitis Care',
    slug: 'udder-mastitis-care',
    icon: 'ShieldCheck',
    subCategories: ['Udder Immunity & Vitamin H']
  },
  {
    id: 'cat-7',
    name: 'Dewormers & Parasite Control',
    slug: 'dewormers-parasite-control',
    icon: 'Activity',
    subCategories: ['Broad-Spectrum Oral Dewormer', 'Liver Fluke & Roundworm Control']
  },
  {
    id: 'cat-8',
    name: 'Ectoparasite & Wound Care',
    slug: 'ectoparasite-wound-care',
    icon: 'Sparkles',
    subCategories: ['Tick & Mite Topical Spray', 'Wound & FMD Foot Care']
  },
  {
    id: 'cat-9',
    name: 'Electrolytes & Stress Care',
    slug: 'electrolytes-stress-care',
    icon: 'Droplet',
    subCategories: ['Summer Heat & Hydration Powder']
  },
  {
    id: 'cat-10',
    name: 'Metabolic & Energy Boosters',
    slug: 'metabolic-energy-boosters',
    icon: 'Activity',
    subCategories: ['Oral Ketosis & Glucose Booster']
  },
  {
    id: 'cat-11',
    name: 'Poultry Supplements',
    slug: 'poultry-supplements',
    icon: 'Feather',
    subCategories: ['Broiler Growth & Vitamin Liquid', 'Layer Calcium & Trace Mix']
  },
  {
    id: 'cat-12',
    name: 'Goat, Sheep & Calf Care',
    slug: 'goat-sheep-nutrition',
    icon: 'Wheat',
    subCategories: ['Calf Growth & Milk Replacer', 'Goat & Sheep Growth Formula']
  },
  {
    id: 'cat-13',
    name: 'Herbal Veterinary Products',
    slug: 'herbal-products',
    icon: 'Leaf',
    subCategories: ['Herbal Immunity & Recovery']
  }
];

export const DISEASES: SeedDisease[] = [
  {
    id: 'dis-1',
    name: 'Milk Fever & Post-Calving Hypocalcemia',
    slug: 'milk-fever-hypocalcemia',
    summary: 'Sudden drop in blood calcium level post-calving causing paralysis, weakness, and severe milk reduction.',
    symptoms: 'Inability to stand, cold ears, dull eyes, severe milk yield reduction, muscle tremors.',
    category: 'Metabolic & Parturition',
    targetAnimals: ['COW', 'BUFFALO', 'GOAT']
  },
  {
    id: 'dis-2',
    name: 'Poor Digestion, Bloating & Anorexia',
    slug: 'poor-digestion-bloating',
    summary: 'Rumen motility slowdown, gas accumulation, indigestive bloat, and off-feed condition.',
    symptoms: 'Loss of appetite, hard feces, abdominal distension, reduced rumination.',
    category: 'Digestive & Rumen System',
    targetAnimals: ['COW', 'BUFFALO', 'GOAT', 'SHEEP', 'HORSE']
  },
  {
    id: 'dis-3',
    name: 'Liver Dysfunction & Feed Toxin Stress',
    slug: 'liver-dysfunction-toxin',
    summary: 'Feed toxin buildup, hepatitis, fatty liver, and reduced nutrient absorption.',
    symptoms: 'Sluggish feed intake, dull skin coat, jaundice, poor growth rate, reduced immunity.',
    category: 'Hepatic & Immunity',
    targetAnimals: ['COW', 'BUFFALO', 'POULTRY', 'GOAT', 'PET']
  },
  {
    id: 'dis-4',
    name: 'Bone Weakness & Trace Mineral Deficiency',
    slug: 'bone-weakness-deficiency',
    summary: 'Fragile joints, pica (eating mud/plastic), and slow body growth in young calves.',
    symptoms: 'Joint stiffness, difficulty standing, licking soil or walls, rickets.',
    category: 'Nutritional Deficiency',
    targetAnimals: ['COW', 'BUFFALO', 'GOAT', 'SHEEP', 'HORSE', 'PET']
  }
];

export const PRODUCTS: SeedProduct[] = [
  {
    "id": "prod-1",
    "title": "CALCIMEX-GOLD (Liquid Calcium)",
    "slug": "calcimex-gold-liquid-calcium",
    "sku": "AMX-CAL-GOLD-01",
    "category": "Calcium Supplements",
    "subCategory": "Liquid Oral Calcium",
    "summary": "Liquid Feed Supplement of Calcium, Phosphorus, Vit. A, B12, D3, E, Minerals & Herbs Extract for Stronger Animals & Higher Productivity.",
    "description": "CALCIMEX-GOLD is a premium liquid calcium formulation fortified with high bio-available phosphorus, essential vitamins, organic minerals, and standardized herbal galactagogue extracts. Engineered to optimize milk production in dairy cattle, support healthy lactation cycles, strengthen bones, and accelerate recovery after calving.",
    "targetAnimals": [
      "COW",
      "BUFFALO",
      "GOAT",
      "SHEEP",
      "POULTRY"
    ],
    "isFeatured": true,
    "isBestSeller": true,
    "image": "/images/calcimex-gold.jpg",
    "images": [
      "/images/calcimex-gold.jpg",
      "/images/angles/calcimex-gold-side.jpg",
      "/images/angles/calcimex-gold-angle34.jpg",
      "/images/angles/calcimex-gold-top.jpg",
      "/images/angles/calcimex-gold-back.jpg",
      "/images/posters/calcimex-gold.jpg"
    ],
    "videoUrl": "/videos/animex-company-showcase.mp4",
    "variants": [
      "1 Litre Bottle",
      "2 Litre Can",
      "5 Litre Can",
      "10 Litre Can"
    ],
    "variantMrps": {
      "1 Litre Bottle": "₹195",
      "2 Litre Can": "₹365",
      "5 Litre Can": "₹820",
      "10 Litre Can": "₹1,450"
    },
    "benefits": [
      "Optimizes milk production in dairy cattle & buffaloes",
      "Supports healthy lactation cycle & maintains peak yield",
      "Improves calcium & phosphorus utilization",
      "Strengthens bones, teeth & joints",
      "Helps reduce mineral deficiency symptoms & pica",
      "Enhances immunity and overall vitality",
      "Promotes faster recovery after calving",
      "Improves feed conversion efficiency and productivity"
    ],
    "ingredients": [
      {
        "name": "Calcium (Bio-Available)",
        "quantity": "3,600 mg"
      },
      {
        "name": "Phosphorus",
        "quantity": "1,800 mg"
      },
      {
        "name": "Vitamin D3",
        "quantity": "16,000 IU"
      },
      {
        "name": "Vitamin B12",
        "quantity": "200 mcg"
      },
      {
        "name": "Vitamin A",
        "quantity": "10,000 IU"
      },
      {
        "name": "Vitamin E",
        "quantity": "50 mg"
      },
      {
        "name": "Shatavari & Herbal Extracts",
        "quantity": "5,000 mg"
      }
    ],
    "dosage": "Cow & Buffalo: 50 to 100 ml daily | Sheep & Goat: 10 to 20 ml daily | Calves: 40 ml daily | Poultry per 100 birds: 50-100 ml daily.",
    "diseases": [
      "milk-fever-hypocalcemia",
      "nutritional-deficiency-milk-drop"
    ],
    "mrp": "₹195 – ₹1,450 (Pack-wise MRP)",
    "storageInfo": "Store in a cool, dry place away from direct sunlight. Shake well before use. Shelf Life: 24 Months."
  },
  {
    "id": "prod-2",
    "title": "CALCIMEX GEL ADVANCE (Triple Power Oral Calcium Gel)",
    "slug": "calcimex-gel-advance",
    "sku": "AMX-CAL-GEL-02",
    "category": "Calcium Supplements",
    "subCategory": "Oral Calcium Gel",
    "summary": "Triple Power Oral Calcium Gel With Vitamins, Minerals, PG, Bypass Fat & Herbal Extract — Gives Energy, Boosts Immunity & Increases Milk.",
    "description": "CALCIMEX GEL ADVANCE is a super-concentrated oral ionic calcium gel delivering 43.5g of rapid-absorption ionic calcium alongside energy-boosting Propylene Glycol, Bypass Fat (20g), Vitamin D3 (160,000 IU), Niacinamide, and herbal extracts. Prevents downer cow syndrome and immediate post-calving milk fever.",
    "targetAnimals": [
      "COW",
      "BUFFALO"
    ],
    "isFeatured": true,
    "isBestSeller": true,
    "image": "/images/calcimex-gel.jpg",
    "images": [
      "/images/calcimex-gel.jpg",
      "/images/angles/calcimex-gel-side.jpg",
      "/images/angles/calcimex-gel-angle34.jpg",
      "/images/angles/calcimex-gel-top.jpg",
      "/images/angles/calcimex-gel-back.jpg",
      "/images/posters/calcimex-gel.jpg"
    ],
    "videoUrl": "/videos/cattle-farm-herd.mp4",
    "variants": [
      "300 ml Single Dose Tube"
    ],
    "variantMrps": {
      "300 ml Single Dose Tube": "₹280"
    },
    "benefits": [
      "Prevents Milk Fever & acute Post-Calving Hypocalcemia",
      "Fulfills instant plasma calcium demand immediately after parturition",
      "Provides balanced energy & stamina (Propylene Glycol + Bypass Fat)",
      "Improves liver metabolism & boosts post-calving immunity",
      "Rapidly elevates milk let-down and overall lactation output"
    ],
    "ingredients": [
      {
        "name": "Ionic Calcium",
        "quantity": "43.5 gm"
      },
      {
        "name": "Tri Calcium Phosphate",
        "quantity": "10,000 mg"
      },
      {
        "name": "Vitamin D3",
        "quantity": "1,60,000 IU"
      },
      {
        "name": "Niacinamide",
        "quantity": "3,000 mg"
      },
      {
        "name": "Biotin",
        "quantity": "10,000 mcg"
      },
      {
        "name": "Vitamin B12",
        "quantity": "2,400 mcg"
      },
      {
        "name": "Magnesium & Zinc",
        "quantity": "3,200 mg / 1,600 mg"
      },
      {
        "name": "Calcium Lactate & Propylene Glycol",
        "quantity": "5,000 mg / 15 gm"
      },
      {
        "name": "Bypass FAT & Ashwagandha/Shatavari",
        "quantity": "20 gm / Herbal Extract"
      }
    ],
    "dosage": "To Prevent Milk Fever: Administer 1 tube 6-12 hours prior to calving & 1 tube within 6-12 hours after calving. For High Milk Yield: 1 tube daily for 5-10 days.",
    "diseases": [
      "milk-fever-hypocalcemia",
      "nutritional-deficiency-milk-drop"
    ],
    "mrp": "₹280 / 300 ml Tube",
    "storageInfo": "Store below 30°C in a cool, dry place. Do not freeze. Shelf Life: 24 Months."
  },
  {
    "id": "prod-3",
    "title": "RUMEN MEX (For Rumen & Gut Health)",
    "slug": "rumen-mex-gut-health",
    "sku": "AMX-RUMN-03",
    "category": "Rumen & Gut Health",
    "subCategory": "Digestive & Rumenotoric Liquid",
    "summary": "Herbal Rumenotoric with Bio-Active Minerals, Lactobacillus & Carminative Extracts — Improves Appetite, Digestion & Reduces Bloating.",
    "description": "RUMEN MEX is an advanced microbial and herbal digestive restorative engineered with Lactobacillus probiotics, rumen stimulants, and bio-available minerals. Relieves ruminal tympany (bloating), restores microflora post-antibiotic therapy, activates appetite, and improves total milk yield.",
    "targetAnimals": [
      "COW",
      "BUFFALO",
      "GOAT",
      "SHEEP",
      "HORSE"
    ],
    "isFeatured": true,
    "isBestSeller": false,
    "image": "/images/rumen-mex.jpg",
    "images": [
      "/images/rumen-mex.jpg",
      "/images/angles/rumen-mex-side.jpg",
      "/images/angles/rumen-mex-angle34.jpg",
      "/images/angles/rumen-mex-top.jpg",
      "/images/angles/rumen-mex-back.jpg",
      "/images/posters/rumen-mex.jpg"
    ],
    "videoUrl": "/videos/liquid-formulation-assay.mp4",
    "variants": [
      "300 ml Bottle",
      "1 Litre Bottle"
    ],
    "variantMrps": {
      "300 ml Bottle": "₹210",
      "1 Litre Bottle": "₹590"
    },
    "benefits": [
      "Activates rumen motility, relieves bloating, tympany & indigestion",
      "Restores beneficial Lactobacillus & digestive microflora naturally",
      "Rapidly boosts appetite and feed intake during seasonal stress",
      "Enhances nutrient assimilation for higher milk production & fat",
      "100% safe herbal formula with zero side effects"
    ],
    "ingredients": [
      {
        "name": "Ginger & Gentian Root Extracts",
        "quantity": "4,500 mg"
      },
      {
        "name": "Nux Vomica & Cobalt Chloride",
        "quantity": "1,200 mg"
      },
      {
        "name": "Live Lactobacillus Probiotics",
        "quantity": "10 Billion CFU"
      },
      {
        "name": "Digestive Carminative Herbs",
        "quantity": "3,000 mg"
      }
    ],
    "dosage": "Large Animals (Cow, Buffalo, Horse): 300 ml daily for 3-5 days | Small Animals (Goat, Sheep, Calves): 150 ml daily for 4-6 days.",
    "diseases": [
      "poor-digestion-bloating",
      "liver-dysfunction-toxin"
    ],
    "mrp": "₹210 – ₹590 (Pack-wise MRP)",
    "storageInfo": "Store in a cool, dry place protected from heat and sunlight. Shelf Life: 24 Months."
  },
  {
    "id": "prod-4",
    "title": "ANIMEX LIV (Herbal Liver Tonic)",
    "slug": "animex-liv-herbal-liver-tonic",
    "sku": "AMX-LIV-04",
    "category": "Liver Tonics",
    "subCategory": "Herbal Liver Tonic",
    "summary": "Herbal Based Natural & Safe Powerful Liver Tonic for Better Liver Health & Overall Productivity (Choline | Liver Extract | Herbs Extracts).",
    "description": "ANIMEX LIV is a high-potency hepato-protective herbal tonic formulated with Choline Chloride, Liver Extract, and active herbal bio-flavonoids. Protects liver cells against feed toxins, improves digestion, boosts appetite, and increases daily milk output.",
    "targetAnimals": [
      "COW",
      "BUFFALO",
      "GOAT",
      "SHEEP",
      "POULTRY",
      "PET"
    ],
    "isFeatured": true,
    "isBestSeller": true,
    "image": "/images/animex-liv.jpg",
    "images": [
      "/images/animex-liv.jpg",
      "/images/angles/animex-liv-side.jpg",
      "/images/angles/animex-liv-angle34.jpg",
      "/images/angles/animex-liv-top.jpg",
      "/images/angles/animex-liv-back.jpg",
      "/images/posters/animex-liv.jpg"
    ],
    "videoUrl": "/videos/quality-control-lab.mp4",
    "variants": [
      "500 ml",
      "1 Litre Bottle",
      "5 Litre Can"
    ],
    "variantMrps": {
      "500 ml": "₹145",
      "1 Litre Bottle": "₹265",
      "5 Litre Can": "₹1,050"
    },
    "benefits": [
      "Detoxifies liver from mycotoxins, chemical & medicinal residues",
      "Regenerates hepatic cells and prevents fatty liver syndrome",
      "Significantly improves sluggish appetite and feed conversion rate",
      "Boosts daily milk quantity and fat richness in dairy herds",
      "Enhances immunity and survival rate across poultry and livestock"
    ],
    "ingredients": [
      {
        "name": "Choline Chloride",
        "quantity": "2,500 mg"
      },
      {
        "name": "Liver Extract",
        "quantity": "1,500 mg"
      },
      {
        "name": "Herbal Bio-Extracts (Kalmegh, Bhumi Amla)",
        "quantity": "3,000 mg"
      },
      {
        "name": "Vitamin B-Complex Fortified",
        "quantity": "500 mg"
      }
    ],
    "dosage": "Cattle & Buffalo: 50-100 ml daily | Sheep & Goat: 15-20 ml daily | Poultry: 10-20 ml per 100 birds in drinking water.",
    "diseases": [
      "liver-dysfunction-toxin",
      "poor-digestion-bloating"
    ],
    "mrp": "₹145 – ₹1,050 (Pack-wise MRP)",
    "storageInfo": "Store in a cool, dark place. Keep bottle tightly closed. Shelf Life: 24 Months."
  },
  {
    "id": "prod-5",
    "title": "UTRIMEX (Uterine Cleanser & Restorative)",
    "slug": "utrimex-uterine-cleanser",
    "sku": "AMX-UTRI-05",
    "category": "Uterine & Fertility Boosters",
    "subCategory": "Uterine Cleanser & Restorative",
    "summary": "Comprehensive Post-Calving Herbal Uterine Cleanser & Reproductive Tonic for Cows & Buffaloes.",
    "description": "UTRIMEX is a highly potent herbal uterine cleanser and tonic formulated to clean the uterus post-calving, remove placenta/pus/debris, prevent uterine bacterial infections, contract uterine walls, and bring cows & buffaloes into timely heat cycles for higher milk productivity.",
    "targetAnimals": [
      "COW",
      "BUFFALO"
    ],
    "isFeatured": true,
    "isBestSeller": true,
    "image": "/images/utrimex.jpg",
    "images": [
      "/images/utrimex.jpg",
      "/images/angles/utrimex-side.jpg",
      "/images/angles/utrimex-angle34.jpg",
      "/images/angles/utrimex-top.jpg",
      "/images/angles/utrimex-back.jpg",
      "/images/posters/utrimex.jpg"
    ],
    "videoUrl": "/videos/dairy-cow-nutrition.mp4",
    "variants": [
      "500 ml. Bottle"
    ],
    "variantMrps": {
      "500 ml. Bottle": "₹220"
    },
    "benefits": [
      "Supports natural cleansing and expulsion of lochial discharge post-calving",
      "Helps maintain uterine hygiene and protects against postpartum infections",
      "Aids timely expulsion of retained placenta (ROP) comfortably",
      "Promotes uterine involution for timely estrus cycles & higher conception rates",
      "100% herbal non-hormonal formula — safe for lactating dairy animals"
    ],
    "ingredients": [
      {
        "name": "Aloes Extract",
        "quantity": "1,500 mg"
      },
      {
        "name": "Gloriosa Superba Extract",
        "quantity": "500 mg"
      },
      {
        "name": "Vasaka Extract",
        "quantity": "1,000 mg"
      },
      {
        "name": "Harmal Extract",
        "quantity": "750 mg"
      }
    ],
    "dosage": "100-200 ml daily post-calving for 3-5 days or as advised by veterinary consultant.",
    "diseases": [
      "milk-fever-hypocalcemia"
    ],
    "mrp": "₹220 / 500 ml Bottle",
    "storageInfo": "Store in a cool, dry place away from direct sunlight. Shelf Life: 24 Months."
  },
  {
    "id": "prod-6",
    "title": "MILKYMEX-DS™ (Chelated Mineral Mixture Powder)",
    "slug": "milkymex-ds-mineral-mixture",
    "sku": "AMX-MLK-DS-06",
    "category": "Mineral Mixtures",
    "subCategory": "Chelated Mineral Powder",
    "summary": "Balanced Livestock Nutrition for Higher Milk Yield & Profitability — Premium Chelated Minerals, Vitamins & Probiotics.",
    "description": "MILKYMEX-DS™ is a high-grade premium chelated mineral mixture powder enriched with essential minerals, vitamins, and probiotics. Specially formulated for cows, buffaloes, goats, sheep, and poultry to increase milk yield, fat percentage, bone strength, fertility, and immunity.",
    "targetAnimals": [
      "COW",
      "BUFFALO",
      "GOAT",
      "SHEEP",
      "POULTRY"
    ],
    "isFeatured": true,
    "isBestSeller": true,
    "image": "/images/milkymex-ds.jpg",
    "images": [
      "/images/milkymex-ds.jpg",
      "/images/angles/milkymex-ds-side.jpg",
      "/images/angles/milkymex-ds-angle34.jpg",
      "/images/angles/milkymex-ds-top.jpg",
      "/images/angles/milkymex-ds-back.jpg",
      "/images/posters/milkymex-ds.jpg"
    ],
    "videoUrl": "/videos/goat-sheep-health.mp4",
    "variants": [
      "1 kg Pack",
      "5 kg Bucket",
      "10 kg Bucket",
      "25 kg Pack / Bucket"
    ],
    "variantMrps": {
      "1 kg Pack": "₹230",
      "5 kg Bucket": "₹950",
      "10 kg Bucket": "₹1,800",
      "25 kg Pack / Bucket": "₹4,200"
    },
    "benefits": [
      "Boosts daily milk production, Fat% & SNF significantly",
      "Prevents silent heat, repeat breeding & anoestrus issues",
      "Chelated Zinc, Copper, Manganese & Cobalt ensure 3x higher absorption",
      "Strengthens skeletal frame, hooves and immune resistance",
      "Balanced probiotics enhance overall gut fermentation and growth"
    ],
    "ingredients": [
      {
        "name": "Calcium & Phosphorus (Chelated)",
        "quantity": "25.5% / 12.75%"
      },
      {
        "name": "Chelated Zinc, Copper, Cobalt & Manganese",
        "quantity": "High Bio-Available"
      },
      {
        "name": "Vitamin A, D3, E & Nicotinamide",
        "quantity": "Complete Matrix"
      },
      {
        "name": "Live Yeast & Shatavari Extracts",
        "quantity": "Pure Extract"
      }
    ],
    "dosage": "Cattle & Buffalo: 50g daily | Calf, Sheep & Goat: 15-20g daily | Poultry: 1kg per 100kg feed mixture.",
    "diseases": [
      "nutritional-deficiency-milk-drop",
      "poor-digestion-bloating"
    ],
    "mrp": "₹230 – ₹4,200 (Pack-wise MRP)",
    "storageInfo": "Keep container tightly sealed in a cool, dry place away from moisture. Shelf Life: 24 Months."
  },
  {
    "id": "prod-7",
    "title": "CALCIMEX-BOLUS (Chelated Calcium & Vit D3 Bolus)",
    "slug": "calcimex-bolus",
    "sku": "AMX-CAL-BOL-07",
    "category": "Calcium Supplements",
    "subCategory": "Calcium & Vitamin Bolus",
    "summary": "Slow-Release Chelated Calcium, Phosphorus & Vitamin D3 Bolus for Lactating Cows, Buffaloes & Dry Period Bone Support.",
    "description": "CALCIMEX-BOLUS delivers sustained-release chelated calcium, available phosphorus, Vitamin D3, and B12 in easy-to-administer scored boluses. Ideal for routine calcium supplementation during late pregnancy and heavy lactation.",
    "targetAnimals": [
      "COW",
      "BUFFALO"
    ],
    "isFeatured": false,
    "isBestSeller": true,
    "image": "/images/animex-cal-bolus.jpg",
    "images": [
      "/images/animex-cal-bolus.jpg",
      "/images/angles/calcimex-bolus-side.jpg",
      "/images/angles/calcimex-bolus-angle34.jpg",
      "/images/angles/calcimex-bolus-top.jpg",
      "/images/angles/calcimex-bolus-back.jpg"
    ],
    "videoUrl": "/videos/animex-company-showcase.mp4",
    "variants": [
      "20 Bolus Strip",
      "100 Bolus Jar"
    ],
    "variantMrps": {
      "20 Bolus Strip": "₹180",
      "100 Bolus Jar": "₹820"
    },
    "benefits": [
      "Sustained daily calcium & phosphorus release for milking cows & buffaloes",
      "Helps prevent sub-clinical hypocalcemia and bone demineralization",
      "Fortified with Vitamin D3 and B12 for efficient intestinal absorption",
      "Zero spillage blister strips convenient for field veterinarians"
    ],
    "ingredients": [
      {
        "name": "Calcium (Chelated)",
        "quantity": "2,000 mg"
      },
      {
        "name": "Phosphorus",
        "quantity": "1,000 mg"
      },
      {
        "name": "Vitamin D3",
        "quantity": "10,000 IU"
      },
      {
        "name": "Vitamin B12",
        "quantity": "100 mcg"
      }
    ],
    "dosage": "Cattle & Buffalo: 2 Bolus twice daily for 5-10 days or during peak lactation.",
    "diseases": [
      "milk-fever-hypocalcemia",
      "nutritional-deficiency-milk-drop"
    ],
    "mrp": "₹180 – ₹820 (Pack-wise MRP)",
    "storageInfo": "Store in a cool, dry place protected from moisture. Shelf Life: 24 Months."
  },
  {
    "id": "prod-8",
    "title": "UDDER-CARE E+ (Mastitis & Udder Immunity Liquid)",
    "slug": "udder-care-e-plus",
    "sku": "AMX-UDDR-08",
    "category": "Udder & Mastitis Care",
    "subCategory": "Udder Immunity & Vitamin H",
    "summary": "High-Potency Vitamin H (Biotin), Vitamin E, Selenium & Vitamin A Oral Liquid for Healthy Udder Tissue & Mastitis Defense.",
    "description": "UDDER-CARE E+ regenerates udder epithelial tissues, lowers somatic cell count (SCC), and strengthens teat canal immunity against sub-clinical and clinical mastitis infections.",
    "targetAnimals": [
      "COW",
      "BUFFALO",
      "GOAT"
    ],
    "isFeatured": true,
    "isBestSeller": true,
    "image": "/images/animex-udder-care.jpg",
    "images": [
      "/images/animex-udder-care.jpg",
      "/images/angles/udder-care-e-plus-side.jpg",
      "/images/angles/udder-care-e-plus-angle34.jpg",
      "/images/angles/udder-care-e-plus-top.jpg",
      "/images/angles/udder-care-e-plus-back.jpg"
    ],
    "videoUrl": "/videos/dairy-cow-nutrition.mp4",
    "variants": [
      "250 ml Bottle",
      "500 ml Bottle",
      "1 Litre Bottle"
    ],
    "variantMrps": {
      "250 ml Bottle": "₹260",
      "500 ml Bottle": "₹480",
      "1 Litre Bottle": "₹890"
    },
    "benefits": [
      "Strengthens udder keratin plug & reduces somatic cell count (SCC)",
      "Accelerates udder tissue healing during mastitis & teat cracking",
      "Promotes lustrous skin coat and stronger hooves with high-dose Biotin",
      "Supports clean, high-grade milk production without antibiotic residue"
    ],
    "ingredients": [
      {
        "name": "Vitamin H (Biotin)",
        "quantity": "12.5 mg"
      },
      {
        "name": "Vitamin E (Alpha-Tocopherol)",
        "quantity": "1,500 IU"
      },
      {
        "name": "Organic Selenium",
        "quantity": "10 mg"
      },
      {
        "name": "Vitamin A & Vitamin D3",
        "quantity": "50,000 IU / 10,000 IU"
      }
    ],
    "dosage": "Cow & Buffalo: 10-20 ml daily for 10 days | Goat & Sheep: 5 ml daily.",
    "diseases": [
      "nutritional-deficiency-milk-drop"
    ],
    "mrp": "₹260 – ₹890 (Pack-wise MRP)",
    "storageInfo": "Store in a cool, dark place away from sunlight. Shelf Life: 24 Months."
  },
  {
    "id": "prod-9",
    "title": "FERTIMEX-HEAT (Estrus & Conception Booster Bolus)",
    "slug": "fertimex-heat",
    "sku": "AMX-FERT-09",
    "category": "Uterine & Fertility Boosters",
    "subCategory": "Heat Induction & Fertility",
    "summary": "Chelated Copper, Zinc, Cobalt, Phosphorus & Vitamin A-E Fertility Bolus for Silent Heat & Repeat Breeding Cows & Buffaloes.",
    "description": "FERTIMEX-HEAT corrects trace mineral imbalances responsible for silent heat, delayed ovulation, and repeat breeding in dairy cows and heifers, stimulating healthy ovarian follicle maturity and strong conception.",
    "targetAnimals": [
      "COW",
      "BUFFALO"
    ],
    "isFeatured": false,
    "isBestSeller": false,
    "image": "/images/animex-fertimex.jpg",
    "images": [
      "/images/animex-fertimex.jpg",
      "/images/angles/fertimex-heat-side.jpg",
      "/images/angles/fertimex-heat-angle34.jpg",
      "/images/angles/fertimex-heat-top.jpg",
      "/images/angles/fertimex-heat-back.jpg"
    ],
    "videoUrl": "/videos/dairy-cow-nutrition.mp4",
    "variants": [
      "10 Bolus Box",
      "30 Bolus Box"
    ],
    "variantMrps": {
      "10 Bolus Box": "₹240",
      "30 Bolus Box": "₹660"
    },
    "benefits": [
      "Induces timely ovulatory estrus in silent heat & anoestrus animals",
      "Improves AI conception rate & reduces costly repeat breeding cycles",
      "Chelated Copper, Zinc & Cobalt nourish reproductive tract hormones",
      "Non-hormonal mineral-vitamin support safe for pregnant/lactating cattle"
    ],
    "ingredients": [
      {
        "name": "Chelated Copper",
        "quantity": "1,200 mg"
      },
      {
        "name": "Chelated Zinc",
        "quantity": "1,500 mg"
      },
      {
        "name": "Cobalt & Available Phosphorus",
        "quantity": "150 mg / 1,000 mg"
      },
      {
        "name": "Vitamins A & E",
        "quantity": "50,000 IU / 500 IU"
      }
    ],
    "dosage": "1 Bolus daily for 10 consecutive days prior to expected breeding cycle.",
    "diseases": [
      "nutritional-deficiency-milk-drop"
    ],
    "mrp": "₹240 – ₹660 (Pack-wise MRP)",
    "storageInfo": "Store in cool dry place inside sealed blister strip. Shelf Life: 24 Months."
  },
  {
    "id": "prod-10",
    "title": "PROBIO-RUMEN BOLUS (Live Yeast & Enzyme Bolus)",
    "slug": "probio-rumen-bolus",
    "sku": "AMX-PROB-10",
    "category": "Rumen & Gut Health",
    "subCategory": "Probiotic & Digestive Bolus",
    "summary": "High-Concentration Saccharomyces cerevisiae, Lactobacillus & Digestive Enzymes Bolus for Acute Indigestion & Off-Feed Recovery.",
    "description": "PROBIO-RUMEN BOLUS repopulates healthy rumen microflora rapidly after grain overload, acidosis, anorexia, or prolonged antibiotic treatment, restoring Cud chewing and feed digestibility.",
    "targetAnimals": [
      "COW",
      "BUFFALO",
      "GOAT",
      "SHEEP"
    ],
    "isFeatured": false,
    "isBestSeller": false,
    "image": "/images/animex-probio-rumen.jpg",
    "images": [
      "/images/animex-probio-rumen.jpg",
      "/images/angles/probio-rumen-bolus-side.jpg",
      "/images/angles/probio-rumen-bolus-angle34.jpg",
      "/images/angles/probio-rumen-bolus-top.jpg",
      "/images/angles/probio-rumen-bolus-back.jpg"
    ],
    "videoUrl": "/videos/liquid-formulation-assay.mp4",
    "variants": [
      "12 Bolus Strip",
      "50 Bolus Jar"
    ],
    "variantMrps": {
      "12 Bolus Strip": "₹155",
      "50 Bolus Jar": "₹580"
    },
    "benefits": [
      "Rapidly stabilizes rumen pH during acidosis and sudden feed changes",
      "Restarts rumination & cud chewing in off-feed cattle and goats",
      "Improves fiber digestion and milk fat percentage naturally",
      "Safe co-therapy alongside veterinary antibiotics"
    ],
    "ingredients": [
      {
        "name": "Saccharomyces cerevisiae",
        "quantity": "30 Billion CFU"
      },
      {
        "name": "Lactobacillus acidophilus",
        "quantity": "5 Billion CFU"
      },
      {
        "name": "DL-Methionine & Cobalt",
        "quantity": "500 mg / 40 mg"
      },
      {
        "name": "Herbal Digestive Enzymes",
        "quantity": "1,000 mg"
      }
    ],
    "dosage": "Cattle & Buffalo: 2 Bolus twice daily for 3-5 days | Goat & Sheep: 1/2 Bolus daily.",
    "diseases": [
      "poor-digestion-bloating"
    ],
    "mrp": "₹155 – ₹580 (Pack-wise MRP)",
    "storageInfo": "Keep lid tightly closed in a cool, dry place. Shelf Life: 24 Months."
  },
  {
    "id": "prod-11",
    "title": "ANIMEX WORM-NIL (Albendazole + Ivermectin Dewormer)",
    "slug": "animex-worm-nil",
    "sku": "AMX-WORM-11",
    "category": "Dewormers & Parasite Control",
    "subCategory": "Broad-Spectrum Oral Dewormer",
    "summary": "Broad-Spectrum Albendazole 2.5% & Ivermectin 0.1% Oral Suspension for Roundworms, Tapeworms, Lungworms & Mites.",
    "description": "ANIMEX WORM-NIL combines Albendazole and Ivermectin in a smooth liver-friendly base for complete internal and external deworming of dairy cattle, buffaloes, goats, sheep, and horses.",
    "targetAnimals": [
      "COW",
      "BUFFALO",
      "GOAT",
      "SHEEP",
      "HORSE"
    ],
    "isFeatured": true,
    "isBestSeller": true,
    "image": "/images/animex-worm-nil.jpg",
    "images": [
      "/images/animex-worm-nil.jpg",
      "/images/angles/animex-worm-nil-side.jpg",
      "/images/angles/animex-worm-nil-angle34.jpg",
      "/images/angles/animex-worm-nil-top.jpg",
      "/images/angles/animex-worm-nil-back.jpg"
    ],
    "videoUrl": "/videos/quality-control-lab.mp4",
    "variants": [
      "30 ml Bottle",
      "100 ml Bottle",
      "500 ml Bottle",
      "1 Litre Bottle"
    ],
    "variantMrps": {
      "30 ml Bottle": "₹75",
      "100 ml Bottle": "₹190",
      "500 ml Bottle": "₹680",
      "1 Litre Bottle": "₹1,250"
    },
    "benefits": [
      "Dual-action control against roundworms, tapeworms, lungworms & lice",
      "Helps relieve worm-induced diarrhea, bottle jaw & stunted calf growth",
      "Improves feed conversion & restores body condition score",
      "Smooth palatable suspension easy for drenching"
    ],
    "ingredients": [
      {
        "name": "Albendazole IP",
        "quantity": "25 mg / ml"
      },
      {
        "name": "Ivermectin IP",
        "quantity": "1 mg / ml"
      },
      {
        "name": "Silymarin Hepato-Base",
        "quantity": "Protective q.s."
      }
    ],
    "dosage": "1 ml per 3 kg body weight orally (consult veterinarian during early pregnancy).",
    "diseases": [
      "poor-digestion-bloating",
      "liver-dysfunction-toxin"
    ],
    "mrp": "₹75 – ₹1,250 (Pack-wise MRP)",
    "storageInfo": "Shake well before use. Store away from light & children. Shelf Life: 24 Months."
  },
  {
    "id": "prod-12",
    "title": "FLUKEMEX PLUS (Triclabendazole + Ivermectin Suspension)",
    "slug": "flukemex-plus",
    "sku": "AMX-FLUK-12",
    "category": "Dewormers & Parasite Control",
    "subCategory": "Liver Fluke & Roundworm Control",
    "summary": "Targeted Fasciolicidal Oral Suspension for Immature & Mature Liver Flukes, Stomach Flukes & Gastrointestinal Nematodes.",
    "description": "FLUKEMEX PLUS eradicates all stages of Fasciola hepatica (liver flukes) along with gastrointestinal nematodes, preventing chronic liver damage, anemia, and monsoon grazing weight loss.",
    "targetAnimals": [
      "COW",
      "BUFFALO",
      "GOAT",
      "SHEEP"
    ],
    "isFeatured": false,
    "isBestSeller": false,
    "image": "/images/animex-flukemex.jpg",
    "images": [
      "/images/animex-flukemex.jpg",
      "/images/angles/flukemex-plus-side.jpg",
      "/images/angles/flukemex-plus-angle34.jpg",
      "/images/angles/flukemex-plus-top.jpg",
      "/images/angles/flukemex-plus-back.jpg"
    ],
    "videoUrl": "/videos/quality-control-lab.mp4",
    "variants": [
      "100 ml Bottle",
      "500 ml Bottle",
      "1 Litre Bottle"
    ],
    "variantMrps": {
      "100 ml Bottle": "₹245",
      "500 ml Bottle": "₹890",
      "1 Litre Bottle": "₹1,620"
    },
    "benefits": [
      "Eliminates both immature & adult liver flukes effectively",
      "Protects grazing cattle, buffaloes & sheep during monsoon seasons",
      "Controls blood-sucking worms causing anemia and weakness",
      "Restores liver performance when paired with ANIMEX LIV"
    ],
    "ingredients": [
      {
        "name": "Triclabendazole",
        "quantity": "50 mg / ml"
      },
      {
        "name": "Ivermectin IP",
        "quantity": "1 mg / ml"
      },
      {
        "name": "Stabilized Oral Suspension Base",
        "quantity": "q.s."
      }
    ],
    "dosage": "Cattle & Buffalo: 1 ml per 5 kg body weight | Sheep & Goat: 1 ml per 4 kg body weight.",
    "diseases": [
      "liver-dysfunction-toxin"
    ],
    "mrp": "₹245 – ₹1,620 (Pack-wise MRP)",
    "storageInfo": "Shake vigorously before drenching. Store below 30°C. Shelf Life: 24 Months."
  },
  {
    "id": "prod-13",
    "title": "ECTO-GUARD SPRAY (Herbal Tick, Mite & Fly Spray)",
    "slug": "ecto-guard-spray",
    "sku": "AMX-ECTO-13",
    "category": "Ectoparasite & Wound Care",
    "subCategory": "Tick & Mite Topical Spray",
    "summary": "Non-Toxic Herbal Neem, Karanj & Citronella Topical Trigger Spray for Fast Relief from Ticks, Lice, Mites & Shed Flies.",
    "description": "ECTO-GUARD SPRAY is an eco-friendly herbal ectoparasite repellent safe for dairy cattle, calves, goats, and pets, keeping coats clean and protecting milk animals from tick-borne fevers.",
    "targetAnimals": [
      "COW",
      "BUFFALO",
      "GOAT",
      "SHEEP",
      "PET"
    ],
    "isFeatured": false,
    "isBestSeller": false,
    "image": "/images/animex-ecto-guard.jpg",
    "images": [
      "/images/animex-ecto-guard.jpg",
      "/images/angles/ecto-guard-spray-side.jpg",
      "/images/angles/ecto-guard-spray-angle34.jpg",
      "/images/angles/ecto-guard-spray-top.jpg",
      "/images/angles/ecto-guard-spray-back.jpg"
    ],
    "videoUrl": "/videos/goat-sheep-health.mp4",
    "variants": [
      "250 ml Trigger Spray",
      "500 ml Trigger Spray"
    ],
    "variantMrps": {
      "250 ml Trigger Spray": "₹210",
      "500 ml Trigger Spray": "₹380"
    },
    "benefits": [
      "Repels ticks, fleas, lice, mites and biting flies safely",
      "100% herbal non-organophosphate formula safe around milking animals",
      "Reduces stress scratching and prevents tick-borne irritation",
      "Ergonomic trigger nozzle covers full body & ears effortlessly"
    ],
    "ingredients": [
      {
        "name": "Neem Azadirachtin Oil",
        "quantity": "3.0% w/v"
      },
      {
        "name": "Karanj Seed Extract",
        "quantity": "5.0% w/v"
      },
      {
        "name": "Citronella & Camphor Oil",
        "quantity": "2.5% w/v"
      }
    ],
    "dosage": "Spray uniformly against coat grain on neck, ears, legs & shed walls twice weekly.",
    "diseases": [],
    "mrp": "₹210 – ₹380 (Pack-wise MRP)",
    "storageInfo": "For external veterinary use only. Store away from open flame. Shelf Life: 24 Months."
  },
  {
    "id": "prod-14",
    "title": "ANIMEX HEAL-SPRAY (Antiseptic Wound & FMD Spray)",
    "slug": "animex-heal-spray",
    "sku": "AMX-HEAL-14",
    "category": "Ectoparasite & Wound Care",
    "subCategory": "Wound & FMD Foot Care",
    "summary": "Rapid Herbal Antiseptic, Anti-Maggot & Foot-and-Mouth (FMD) Lesion Healing Spray for Livestock.",
    "description": "ANIMEX HEAL-SPRAY penetrates deep into hoof lesions, surgical cuts, umbilical cords, and maggot-infested wounds with natural Devadaru, Eucalyptus, Neem, and Turmeric oils for fast sterile healing.",
    "targetAnimals": [
      "COW",
      "BUFFALO",
      "GOAT",
      "SHEEP",
      "HORSE"
    ],
    "isFeatured": false,
    "isBestSeller": false,
    "image": "/images/animex-heal-spray.jpg",
    "images": [
      "/images/animex-heal-spray.jpg",
      "/images/angles/animex-heal-spray-side.jpg",
      "/images/angles/animex-heal-spray-angle34.jpg",
      "/images/angles/animex-heal-spray-top.jpg",
      "/images/angles/animex-heal-spray-back.jpg"
    ],
    "videoUrl": "/videos/goat-sheep-health.mp4",
    "variants": [
      "100 ml Spray Can",
      "250 ml Spray Can"
    ],
    "variantMrps": {
      "100 ml Spray Can": "₹165",
      "250 ml Spray Can": "₹340"
    },
    "benefits": [
      "Accelerates healing in FMD mouth/foot lesions and yoke galls",
      "Repels flies & clears maggots naturally without harsh stinging",
      "Forms a protective herbal barrier over cuts, incisions & udder scratches",
      "No antibiotic staining or toxic residue"
    ],
    "ingredients": [
      {
        "name": "Devadaru Oil",
        "quantity": "10.0%"
      },
      {
        "name": "Eucalyptus & Neem Oil",
        "quantity": "8.0%"
      },
      {
        "name": "Turmeric & Camphor Base",
        "quantity": "5.0%"
      }
    ],
    "dosage": "Clean affected wound area gently and spray twice daily until complete recovery.",
    "diseases": [],
    "mrp": "₹165 – ₹340 (Pack-wise MRP)",
    "storageInfo": "Pressurized/topical spray. Keep in a cool place away from heat. Shelf Life: 24 Months."
  },
  {
    "id": "prod-15",
    "title": "COOLMEX-C (Heat Stress & Electrolyte Powder)",
    "slug": "coolmex-c-powder",
    "sku": "AMX-COOL-15",
    "category": "Electrolytes & Stress Care",
    "subCategory": "Summer Heat & Hydration Powder",
    "summary": "Coated Vitamin C, Betaine Anhydrous & Balanced Electrolytes for Summer Heat Stress, Panting & Transport Dehydration.",
    "description": "COOLMEX-C rapidly restores cellular hydration and electrolyte balance during peak Indian summers, preventing sudden milk drop in dairy herds and heat-stroke mortality in poultry flocks.",
    "targetAnimals": [
      "COW",
      "BUFFALO",
      "POULTRY",
      "GOAT",
      "SHEEP"
    ],
    "isFeatured": true,
    "isBestSeller": false,
    "image": "/images/animex-coolmex.jpg",
    "images": [
      "/images/animex-coolmex.jpg",
      "/images/angles/coolmex-c-powder-side.jpg",
      "/images/angles/coolmex-c-powder-angle34.jpg",
      "/images/angles/coolmex-c-powder-top.jpg",
      "/images/angles/coolmex-c-powder-back.jpg"
    ],
    "videoUrl": "/videos/dairy-cow-nutrition.mp4",
    "variants": [
      "500 g Jar",
      "1 kg Pack",
      "5 kg Bucket"
    ],
    "variantMrps": {
      "500 g Jar": "₹215",
      "1 kg Pack": "₹395",
      "5 kg Bucket": "₹1,750"
    },
    "benefits": [
      "Prevents summer heat stroke, excessive panting & milk yield drop",
      "Betaine & Vitamin C maintain osmotic cell hydration rapidly",
      "Ideal recovery drink post-vaccination, deworming & transport stress",
      "Dissolves instantly in drinking water or daily feed"
    ],
    "ingredients": [
      {
        "name": "Vitamin C (Heat-Stable Coated)",
        "quantity": "10,000 mg"
      },
      {
        "name": "Betaine Anhydrous",
        "quantity": "15,000 mg"
      },
      {
        "name": "Sodium, Potassium, Chloride & Dextrose",
        "quantity": "Balanced Electrolyte Matrix"
      }
    ],
    "dosage": "Cattle & Buffalo: 50g daily in water/feed | Poultry: 100g per 1,000 birds in drinking water.",
    "diseases": [
      "nutritional-deficiency-milk-drop"
    ],
    "mrp": "₹215 – ₹1,750 (Pack-wise MRP)",
    "storageInfo": "Seal jar tightly after each use to protect from humidity. Shelf Life: 24 Months."
  },
  {
    "id": "prod-16",
    "title": "ENERGEX-PG (Ketosis & Instant Energy Liquid)",
    "slug": "energex-pg",
    "sku": "AMX-ENRG-16",
    "category": "Metabolic & Energy Boosters",
    "subCategory": "Oral Ketosis & Glucose Booster",
    "summary": "High-Energy Propylene Glycol (85% w/v), Niacinamide & Cobalt Liquid for Negative Energy Balance & Post-Calving Ketosis.",
    "description": "ENERGEX-PG provides immediate glucogenic energy precursors to high-yielding dairy cows during transition and early lactation, preventing ketosis, acetone breath, and sharp milk yield decline.",
    "targetAnimals": [
      "COW",
      "BUFFALO"
    ],
    "isFeatured": false,
    "isBestSeller": false,
    "image": "/images/animex-energex.jpg",
    "images": [
      "/images/animex-energex.jpg",
      "/images/angles/energex-pg-side.jpg",
      "/images/angles/energex-pg-angle34.jpg",
      "/images/angles/energex-pg-top.jpg",
      "/images/angles/energex-pg-back.jpg"
    ],
    "videoUrl": "/videos/cattle-farm-herd.mp4",
    "variants": [
      "500 ml Bottle",
      "1 Litre Bottle"
    ],
    "variantMrps": {
      "500 ml Bottle": "₹320",
      "1 Litre Bottle": "₹590"
    },
    "benefits": [
      "Rapidly elevates blood glucose levels to correct Ketosis & pregnancy toxemia",
      "Prevents fatty liver mobilization during heavy early lactation",
      "Niacin & Cobalt stimulate rumen propionate conversion and appetite",
      "Supports transition cows 10 days pre- and post-calving"
    ],
    "ingredients": [
      {
        "name": "Propylene Glycol (USP Grade)",
        "quantity": "85% w/v"
      },
      {
        "name": "Niacinamide (Vitamin B3)",
        "quantity": "5,000 mg"
      },
      {
        "name": "Cobalt Sulphate & Vit B12",
        "quantity": "120 mg / 500 mcg"
      }
    ],
    "dosage": "Ketosis / Weakness: 200 ml orally twice daily for 3-5 days | Maintenance: 100 ml daily.",
    "diseases": [
      "milk-fever-hypocalcemia",
      "liver-dysfunction-toxin"
    ],
    "mrp": "₹320 – ₹590 (Pack-wise MRP)",
    "storageInfo": "Store in a cool dry place. Keep cap tightly closed. Shelf Life: 24 Months."
  },
  {
    "id": "prod-17",
    "title": "CALF-GROW PRO (Calf Immunity & Weight Gain Liquid)",
    "slug": "calf-grow-pro",
    "sku": "AMX-CALF-17",
    "category": "Goat, Sheep & Calf Care",
    "subCategory": "Calf Growth & Milk Replacer",
    "summary": "Complete Early-Life Nutrition Tonic with Lysine, Methionine, Vitamins A-D3-E & Gut Shield for Faster Calf & Heifer Development.",
    "description": "CALF-GROW PRO builds strong immunity, accelerates daily weight gain, prevents calf scours, and brings young dairy heifers to healthy breeding weight months earlier.",
    "targetAnimals": [
      "COW",
      "BUFFALO"
    ],
    "isFeatured": false,
    "isBestSeller": false,
    "image": "/images/animex-calf-grow.jpg",
    "images": [
      "/images/animex-calf-grow.jpg",
      "/images/angles/calf-grow-pro-side.jpg",
      "/images/angles/calf-grow-pro-angle34.jpg",
      "/images/angles/calf-grow-pro-top.jpg",
      "/images/angles/calf-grow-pro-back.jpg"
    ],
    "videoUrl": "/videos/dairy-cow-nutrition.mp4",
    "variants": [
      "500 ml Bottle",
      "1 Litre Bottle",
      "5 Litre Can"
    ],
    "variantMrps": {
      "500 ml Bottle": "₹210",
      "1 Litre Bottle": "₹390",
      "5 Litre Can": "₹1,680"
    },
    "benefits": [
      "Accelerates daily weight gain & early skeletal frame development",
      "Boosts maternal-gap immunity in newborn cow & buffalo calves",
      "Amino acids L-Lysine & Methionine improve muscle & organ growth",
      "Brings dairy heifers to early maturity for first calving"
    ],
    "ingredients": [
      {
        "name": "L-Lysine & DL-Methionine",
        "quantity": "3,000 mg"
      },
      {
        "name": "Vitamins A, D3, E & B12",
        "quantity": "Balanced Calf Formula"
      },
      {
        "name": "Colostrum Bio-Actives & Zinc",
        "quantity": "1,000 mg"
      }
    ],
    "dosage": "Newborn & Growing Calves: 15-25 ml daily mixed in milk or drinking water.",
    "diseases": [
      "nutritional-deficiency-milk-drop",
      "poor-digestion-bloating"
    ],
    "mrp": "₹210 – ₹1,680 (Pack-wise MRP)",
    "storageInfo": "Store away from sunlight. Shake well before pouring. Shelf Life: 24 Months."
  },
  {
    "id": "prod-18",
    "title": "GOAT-FAT GOLD (Goat & Sheep Growth Tonic)",
    "slug": "goat-fat-gold",
    "sku": "AMX-GOAT-18",
    "category": "Goat, Sheep & Calf Care",
    "subCategory": "Goat & Sheep Growth Formula",
    "summary": "Specialized Goat & Sheep Liquid Weight Gainer, Appetite Stimulant & Milk Enhancer Enriched with Chelated Minerals & Herbs.",
    "description": "GOAT-FAT GOLD is tailored for Osmanabadi, Sirohi, Boer, and local stall-fed goat & sheep units to boost daily body weight gain, meat yield, shiny coat, and healthy kid survival.",
    "targetAnimals": [
      "GOAT",
      "SHEEP"
    ],
    "isFeatured": true,
    "isBestSeller": true,
    "image": "/images/animex-goat-fat.jpg",
    "images": [
      "/images/animex-goat-fat.jpg",
      "/images/angles/goat-fat-gold-side.jpg",
      "/images/angles/goat-fat-gold-angle34.jpg",
      "/images/angles/goat-fat-gold-top.jpg",
      "/images/angles/goat-fat-gold-back.jpg"
    ],
    "videoUrl": "/videos/goat-sheep-health.mp4",
    "variants": [
      "500 ml Bottle",
      "1 Litre Bottle",
      "5 Litre Can"
    ],
    "variantMrps": {
      "500 ml Bottle": "₹185",
      "1 Litre Bottle": "₹340",
      "5 Litre Can": "₹1,450"
    },
    "benefits": [
      "Rapidly increases daily weight gain & meat yield in stall-fed goats",
      "Stimulates fodder appetite and strengthens sheep & goat immunity",
      "Enhances doe milk output for healthier twin/triplet kids",
      "Promotes glossy coat and strong hooves with chelated Zinc & Copper"
    ],
    "ingredients": [
      {
        "name": "Chelated Trace Minerals",
        "quantity": "High Strength"
      },
      {
        "name": "Choline & Amino Acids",
        "quantity": "2,500 mg"
      },
      {
        "name": "Herbal Appetizers (Shatavari, Guduchi)",
        "quantity": "2,000 mg"
      }
    ],
    "dosage": "Adult Goats & Sheep: 10-20 ml daily | Kids & Lambs: 5-10 ml daily.",
    "diseases": [
      "nutritional-deficiency-milk-drop",
      "poor-digestion-bloating"
    ],
    "mrp": "₹185 – ₹1,450 (Pack-wise MRP)",
    "storageInfo": "Store in a cool dry place. Shake before use. Shelf Life: 24 Months."
  },
  {
    "id": "prod-19",
    "title": "POULTRY-BROIL VITA (ADEK + Amino Acid FCR Booster)",
    "slug": "poultry-broil-vita",
    "sku": "AMX-POUL-19",
    "category": "Poultry Supplements",
    "subCategory": "Broiler Growth & Vitamin Liquid",
    "summary": "Concentrated Water-Soluble Vitamins A, D3, E, K, C & Essential Amino Acids for Broiler Weight Gain, Uniformity & Low FCR.",
    "description": "POULTRY-BROIL VITA delivers rapid-acting fat-soluble vitamins and limiting amino acids in drinking water to optimize Feed Conversion Ratio (FCR), flock uniformity, and post-vaccination stress recovery.",
    "targetAnimals": [
      "POULTRY"
    ],
    "isFeatured": false,
    "isBestSeller": false,
    "image": "/images/animex-poultry-broil.jpg",
    "images": [
      "/images/animex-poultry-broil.jpg",
      "/images/angles/poultry-broil-vita-side.jpg",
      "/images/angles/poultry-broil-vita-angle34.jpg",
      "/images/angles/poultry-broil-vita-top.jpg",
      "/images/angles/poultry-broil-vita-back.jpg"
    ],
    "videoUrl": "/videos/quality-control-lab.mp4",
    "variants": [
      "500 ml Bottle",
      "1 Litre Bottle",
      "5 Litre Can"
    ],
    "variantMrps": {
      "500 ml Bottle": "₹240",
      "1 Litre Bottle": "₹440",
      "5 Litre Can": "₹1,920"
    },
    "benefits": [
      "Improves broiler Feed Conversion Ratio (FCR) and market body weight",
      "Minimizes chick early mortality & post-vaccination stress",
      "100% water-soluble without clogging automatic poultry drinkers",
      "Boosts flock immunity and feather uniformity"
    ],
    "ingredients": [
      {
        "name": "Vitamin A & Vitamin D3",
        "quantity": "12,00,000 IU / 2,00,000 IU"
      },
      {
        "name": "Vitamin E & Vitamin C",
        "quantity": "2,500 mg"
      },
      {
        "name": "L-Lysine & DL-Methionine",
        "quantity": "3,500 mg"
      }
    ],
    "dosage": "Broilers & Growers: 10-20 ml per 100 birds daily in drinking water.",
    "diseases": [
      "nutritional-deficiency-milk-drop"
    ],
    "mrp": "₹240 – ₹1,920 (Pack-wise MRP)",
    "storageInfo": "Store in a cool dark place. Use medicated water within 24 hours. Shelf Life: 24 Months."
  },
  {
    "id": "prod-20",
    "title": "EGG-MAX LAYER MINERAL (Shell & Production Mix)",
    "slug": "egg-max-layer-mineral",
    "sku": "AMX-EGG-20",
    "category": "Poultry Supplements",
    "subCategory": "Layer Calcium & Trace Mix",
    "summary": "Chelated Calcium (32%), Available Phosphorus & Trace Mineral Premix for Peak Egg Laying Persistency & Hard Eggshells.",
    "description": "EGG-MAX LAYER MINERAL prevents thin-shelled, cracked, and soft-shell eggs in commercial layers and breeders while sustaining peak hen-day egg production across laying weeks.",
    "targetAnimals": [
      "POULTRY"
    ],
    "isFeatured": false,
    "isBestSeller": false,
    "image": "/images/animex-egg-max.jpg",
    "images": [
      "/images/animex-egg-max.jpg",
      "/images/angles/egg-max-layer-mineral-side.jpg",
      "/images/angles/egg-max-layer-mineral-angle34.jpg",
      "/images/angles/egg-max-layer-mineral-top.jpg",
      "/images/angles/egg-max-layer-mineral-back.jpg"
    ],
    "videoUrl": "/videos/quality-control-lab.mp4",
    "variants": [
      "1 kg Pack",
      "5 kg Bucket",
      "25 kg Bag"
    ],
    "variantMrps": {
      "1 kg Pack": "₹195",
      "5 kg Bucket": "₹860",
      "25 kg Bag": "₹3,600"
    },
    "benefits": [
      "Strengthens eggshell thickness and drastically reduces cracked-egg losses",
      "Maintains peak hen-day egg production and persistent lay curves",
      "Prevents cage layer fatigue with bio-available Calcium & Vitamin D3",
      "Enhances hatchability in poultry breeder flocks"
    ],
    "ingredients": [
      {
        "name": "Bio-Available Calcium",
        "quantity": "32.0%"
      },
      {
        "name": "Available Phosphorus",
        "quantity": "8.0%"
      },
      {
        "name": "Chelated Mn, Zn, Cu & Vit D3",
        "quantity": "Layer Premix Standard"
      }
    ],
    "dosage": "Mix 1 to 2 kg per 100 kg of finished layer mash feed continuously.",
    "diseases": [
      "nutritional-deficiency-milk-drop"
    ],
    "mrp": "₹195 – ₹3,600 (Pack-wise MRP)",
    "storageInfo": "Keep bag/bucket tightly sealed in a cool dry store room. Shelf Life: 24 Months."
  },
  {
    "id": "prod-21",
    "title": "IMMUNO-HERB (Ashwagandha, Tulsi & Giloy Tonic)",
    "slug": "immuno-herb",
    "sku": "AMX-IMMU-21",
    "category": "Herbal Veterinary Products",
    "subCategory": "Herbal Immunity & Recovery",
    "summary": "Pure Standardized Ashwagandha, Tulsi, Giloy & Amla Herbal Oral Tonic for Natural Disease Resistance & Faster Convalescence.",
    "description": "IMMUNO-HERB is a 100% residue-free herbal immunomodulator designed to protect dairy herds, goats, and poultry during weather fluctuations, viral outbreaks, and post-illness recovery.",
    "targetAnimals": [
      "COW",
      "BUFFALO",
      "GOAT",
      "SHEEP",
      "POULTRY",
      "PET"
    ],
    "isFeatured": false,
    "isBestSeller": false,
    "image": "/images/animex-immuno-herb.jpg",
    "images": [
      "/images/animex-immuno-herb.jpg",
      "/images/angles/immuno-herb-side.jpg",
      "/images/angles/immuno-herb-angle34.jpg",
      "/images/angles/immuno-herb-top.jpg",
      "/images/angles/immuno-herb-back.jpg"
    ],
    "videoUrl": "/videos/liquid-formulation-assay.mp4",
    "variants": [
      "500 ml Bottle",
      "1 Litre Bottle",
      "5 Litre Can"
    ],
    "variantMrps": {
      "500 ml Bottle": "₹190",
      "1 Litre Bottle": "₹350",
      "5 Litre Can": "₹1,520"
    },
    "benefits": [
      "Boosts natural cellular immunity against seasonal & viral infections",
      "Reduces stress cortisol after calving, transport or vaccination",
      "Accelerates recovery alongside antibiotics or fever therapy",
      "100% herbal — zero antibiotic or chemical residue in milk"
    ],
    "ingredients": [
      {
        "name": "Ashwagandha (Withania somnifera)",
        "quantity": "2,500 mg"
      },
      {
        "name": "Tulsi & Giloy Standardized Extracts",
        "quantity": "3,000 mg"
      },
      {
        "name": "Amla Natural Vitamin C",
        "quantity": "1,500 mg"
      }
    ],
    "dosage": "Cattle & Buffalo: 50 ml daily | Goat & Sheep: 15 ml daily | Poultry: 15-20 ml per 100 birds.",
    "diseases": [
      "liver-dysfunction-toxin"
    ],
    "mrp": "₹190 – ₹1,520 (Pack-wise MRP)",
    "storageInfo": "Store in a cool, dark place away from sunlight. Shelf Life: 24 Months."
  },
  {
    "id": "prod-22",
    "title": "HOOF & COAT BIOTIN+ (Zinc-Methionine & Biotin Granules)",
    "slug": "hoof-coat-biotin",
    "sku": "AMX-HOOF-22",
    "category": "Mineral Mixtures",
    "subCategory": "Hoof & Coat Supplements",
    "summary": "High-Concentration D-Biotin, Chelated Zinc-Methionine & Copper Granules for Stronger Hooves, Lameness Prevention & Glossy Coat.",
    "description": "HOOF & COAT BIOTIN+ prevents sole ulcers, white line disease, and lameness in heavy high-yielding dairy cows and horses while promoting healthy hoof horn growth and glossy coat sheen.",
    "targetAnimals": [
      "COW",
      "BUFFALO",
      "HORSE",
      "PET"
    ],
    "isFeatured": false,
    "isBestSeller": false,
    "image": "/images/animex-hoof-biotin.jpg",
    "images": [
      "/images/animex-hoof-biotin.jpg",
      "/images/angles/hoof-coat-biotin-side.jpg",
      "/images/angles/hoof-coat-biotin-angle34.jpg",
      "/images/angles/hoof-coat-biotin-top.jpg",
      "/images/angles/hoof-coat-biotin-back.jpg"
    ],
    "videoUrl": "/videos/dairy-cow-nutrition.mp4",
    "variants": [
      "500 g Jar",
      "1 kg Jar",
      "5 kg Bucket"
    ],
    "variantMrps": {
      "500 g Jar": "₹310",
      "1 kg Jar": "₹580",
      "5 kg Bucket": "₹2,550"
    },
    "benefits": [
      "Strengthens hoof horn integrity & prevents lameness on concrete floors",
      "Supports rapid recovery from FMD hoof damage & foot rot",
      "Chelated Zinc & Biotin promote thick glossy skin coat and hair",
      "Easy-mix palatable granules for dairy cattle and show horses"
    ],
    "ingredients": [
      {
        "name": "D-Biotin (Pure)",
        "quantity": "20 mg / 10 g"
      },
      {
        "name": "Zinc-Methionine Chelate",
        "quantity": "3,000 mg"
      },
      {
        "name": "Organic Copper & DL-Methionine",
        "quantity": "1,200 mg"
      }
    ],
    "dosage": "Dairy Cows, Buffaloes & Horses: 10-20 g daily mixed in concentrate feed.",
    "diseases": [
      "nutritional-deficiency-milk-drop"
    ],
    "mrp": "₹310 – ₹2,550 (Pack-wise MRP)",
    "storageInfo": "Keep container tightly closed in a cool, dry place. Shelf Life: 24 Months."
  }
];

export const DEALERS: SeedDealer[] = [
  {
    id: 'dlr-1',
    firmName: 'ANIMEX Corporate Head Office & Main Depot',
    contactName: 'Pratik Haridas Rahane (Director)',
    phone: '+91 93079 90811',
    email: 'animexanimalhealthcare@gmail.com',
    district: 'Ahmednagar',
    state: 'Maharashtra',
    address: '0208/RVN Havaldar Mala, Bahadurpur, Kopargaon Jawalke - 423605',
    status: 'APPROVED'
  },
  {
    id: 'dlr-2',
    firmName: 'ANIMEX Regional Corporate Sales & Distribution Hub',
    contactName: 'Karan Vijay Rahane (Director)',
    phone: '+91 87998 83858',
    email: 'animexanimalhealthcare@gmail.com',
    district: 'Ahmednagar',
    state: 'Maharashtra',
    address: '0208/RVN Havaldar Mala, Bahadurpur, Kopargaon Jawalke - 423605',
    status: 'APPROVED'
  }
];

export const BLOGS: SeedBlog[] = [
  {
    id: 'blog-1',
    title: 'Post-Calving Milk Fever Prevention using CALCIMEX GEL ADVANCE',
    slug: 'prevent-milk-fever-calcimex-gel',
    excerpt: 'Hypocalcemia causes over 70% of post-partum complications in dairy cows. Learn how oral calcium gel administration restores blood ionic calcium levels rapidly.',
    content: 'Within 24 hours of calving, a dairy cow produces several litres of colostrum, drawing massive calcium from blood plasma. CALCIMEX GEL ADVANCE delivers 43.5g of ionic calcium with Propylene Glycol, Vitamin D3 (160,000 IU), Niacinamide, and herbal extracts to prevent downer cow syndrome, retention of placenta (ROP), and metabolic weakness.',
    coverImage: '/images/calcimex-gel.jpg',
    category: 'Calcium & Lactation',
    date: '2026-08-02'
  },
  {
    id: 'blog-2',
    title: 'Maximizing Milk Fat & SNF Percentage with MILKYMEX-DS Chelated Minerals',
    slug: 'maximize-milk-fat-snf-milkymex-ds',
    excerpt: 'How organic chelated trace minerals (Copper, Zinc, Cobalt) and Shatavari galactagogues boost daily milk fat %, SNF, and peak lactation curve.',
    content: 'Balanced nutrition is essential for peak daily milk fat and SNF yield. Standard inorganic mineral salts have low bio-absorption in rumen pH. MILKYMEX-DS contains amino-acid chelated minerals, live yeast culture, Shatavari, and essential vitamins to maximize fat percentage and maintain peak lactation for 300+ days.',
    coverImage: '/images/milkymex-ds.jpg',
    category: 'Nutrition & Milk Fat',
    date: '2026-08-04'
  },
  {
    id: 'blog-3',
    title: 'Managing Bloating, Indigestion & Seasonal Anorexia with RUMEN MEX',
    slug: 'managing-bloating-indigestion-rumen-mex',
    excerpt: 'Rumen acidosis and sluggish microflora cause severe appetite reduction in high-yield dairy cows and buffaloes. Discover herbal bio-buffer therapy.',
    content: 'Sudden feed changes and high-concentrate diet often lead to rumen bloat, gas, and anorexia. RUMEN MEX delivers active Lactobacillus probiotic strains, Ajwain, Ginger, and digestive mineral buffers to quickly stabilize rumen pH and restore appetite.',
    coverImage: '/images/rumen-mex.jpg',
    category: 'Gut & Rumen Health',
    date: '2026-08-05'
  },
  {
    id: 'blog-4',
    title: 'Mastitis Prevention & Udder Health Management in High-Yield Dairy Cows',
    slug: 'mastitis-prevention-udder-health',
    excerpt: 'Subclinical mastitis accounts for over 60% of milk production losses in dairy farms. Learn essential hygienic practices, teat dipping, and herbal udder care.',
    content: 'Mastitis is an inflammatory condition of the mammary gland caused by bacterial pathogens like Staphylococcus aureus and E. coli. Prevention requires clean milking routines, teat disinfection, and feeding vitamins A, E, Selenium & Chromium to boost udder tissue immunity. Early detection with California Mastitis Test (CMT) saves treatment costs.',
    coverImage: '/images/animals/cow.png',
    category: 'Udder Health & Immunity',
    date: '2026-08-07'
  },
  {
    id: 'blog-5',
    title: 'Managing Summer Heat Stress & Milk Yield Drop in Cattle & Buffaloes',
    slug: 'managing-summer-heat-stress-cattle',
    excerpt: 'High ambient temperature and humidity reduce feed intake and drop milk fat SNF. Discover electrolyte balance, yeast culture, and shade management.',
    content: 'Thermal heat stress impairs dry matter intake (DMI) and rumination activity in HF cows and Murrah buffaloes. Supplementing electrolyte salts, bio-buffers, bypass fat, and chelated trace minerals ensures steady milk yield even during 40°C+ summer months.',
    coverImage: '/images/animals/buffalo.png',
    category: 'Heat Stress & Summer Care',
    date: '2026-08-09'
  }
];

export const CERTIFICATES = [
  { id: 'cert-1', title: 'ROC Pune Incorporated Private Limited', issuedBy: 'Ministry of Corporate Affairs Govt. of India (CIN: U46497PN2026PTC256177)', imageUrl: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=600&q=80' },
  { id: 'cert-2', title: 'GMP Certified Veterinary Facility', issuedBy: 'Licensing Authority Govt. of Maharashtra', imageUrl: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=600&q=80' },
  { id: 'cert-3', title: 'ISO 9001:2015 Quality Management System', issuedBy: 'International Accreditation Forum', imageUrl: 'https://images.unsplash.com/photo-1532938911079-1b06ac7ceec7?auto=format&fit=crop&w=600&q=80' }
];

export const TESTIMONIALS = [
  {
    id: 'tst-1',
    farmerName: 'Dnyaneshwar Shinde',
    location: 'Kopargaon, Maharashtra',
    animalType: 'Dairy Farmer (25 Buffaloes)',
    comment: 'After administering CALCIMEX GEL ADVANCE post-calving, our buffalo recovered rapidly within hours without any hypocalcemia weakness. Milk yield and fat percentage remained consistently strong.',
    rating: 5
  },
  {
    id: 'tst-2',
    farmerName: 'Balasaheb Patil',
    location: 'Sangamner, Maharashtra',
    animalType: 'Dairy Farm Owner (40 Cows)',
    comment: 'Feeding 50g of MILKYMEX-DS daily helped improve milk output by 1.5 to 2 litres per cow alongside healthier estrus cycles and conception rates across our herd.',
    rating: 5
  },
  {
    id: 'tst-3',
    farmerName: 'Sachin Deshmukh',
    location: 'Kolhapur, Maharashtra',
    animalType: 'Goat & Sheep Breeder (80 Goats)',
    comment: 'Using ANIMEX LIV liver tonic together with RUMEN MEX noticeably improved feed intake, digestion, and weight gain in our goat and sheep unit.',
    rating: 5
  }
];

export const PRODUCT_REVIEWS: SeedReview[] = [
  {
    id: 'rev-1',
    productId: 'prod-1',
    reviewerName: 'Rajendra Gunjal',
    location: 'Kopargaon, Maharashtra',
    animalType: 'Dairy Farmer (18 Cows)',
    rating: 5,
    comment: 'Regular use of CALCIMEX-GOLD helped maintain steady milk yield and fat percentage across peak lactation while keeping cows energetic.',
    verified: true,
    status: 'APPROVED',
    createdAt: '2026-08-12'
  },
  {
    id: 'rev-2',
    productId: 'prod-1',
    reviewerName: 'Dr. Mahesh Deshpande',
    location: 'Rahata, Ahilyanagar',
    animalType: 'Veterinary Consultant',
    rating: 5,
    comment: 'Good palatability and bio-available Calcium-Phosphorus ratio for post-calving maintenance.',
    verified: true,
    status: 'APPROVED',
    createdAt: '2026-08-18'
  },
  {
    id: 'rev-3',
    productId: 'prod-2',
    reviewerName: 'Dnyaneshwar Shinde',
    location: 'Kopargaon, Maharashtra',
    animalType: 'Dairy Farmer (25 Buffaloes)',
    rating: 5,
    comment: 'Administering CALCIMEX GEL ADVANCE at calving completely prevented post-partum milk fever weakness in our high-yield buffalo.',
    verified: true,
    status: 'APPROVED',
    createdAt: '2026-08-20'
  },
  {
    id: 'rev-4',
    productId: 'prod-3',
    reviewerName: 'Sachin Deshmukh',
    location: 'Kolhapur, Maharashtra',
    animalType: 'Goat & Sheep Farm',
    rating: 5,
    comment: 'RUMEN MEX quickly restored normal appetite and rumination while resolving bloat issues in our flock.',
    verified: true,
    status: 'APPROVED',
    createdAt: '2026-08-22'
  },
  {
    id: 'rev-5',
    productId: 'prod-4',
    reviewerName: 'Vikas Pawar',
    location: 'Nashik, Maharashtra',
    animalType: 'Poultry & Dairy Farm',
    rating: 5,
    comment: 'Noticeable improvement in broiler weight uniformity and dairy herd feed intake after starting ANIMEX LIV.',
    verified: true,
    status: 'APPROVED',
    createdAt: '2026-08-24'
  },
  {
    id: 'rev-6',
    productId: 'prod-5',
    reviewerName: 'Santosh Shelke',
    location: 'Shrirampur, Maharashtra',
    animalType: 'Dairy Farm (12 Buffaloes)',
    rating: 4,
    comment: 'Very effective post-calving herbal cleanser for smooth involution and timely heat cycle return.',
    verified: true,
    status: 'APPROVED',
    createdAt: '2026-08-26'
  },
  {
    id: 'rev-7',
    productId: 'prod-6',
    reviewerName: 'Balasaheb Patil',
    location: 'Sangamner, Maharashtra',
    animalType: 'Dairy Farm (40 Cows)',
    rating: 5,
    comment: 'Daily supplementation of 50g MILKYMEX-DS noticeably improved milk SNF quality and overall herd coat condition.',
    verified: true,
    status: 'APPROVED',
    createdAt: '2026-08-28'
  }
];

export const FAQS = [
  {
    id: 'faq-1',
    question: 'What are the corporate registration (CIN) details of Animex Animal Health Care Pvt. Ltd.?',
    answer: 'ANIMEX ANIMAL HEALTH CARE PRIVATE LIMITED is incorporated under the Registrar of Companies (ROC Pune), Maharashtra (CIN: U46497PN2026PTC256177), led by Directors Mr. Pratik Haridas Rahane and Mr. Karan Vijay Rahane.',
    category: 'Corporate'
  },
  {
    id: 'faq-2',
    question: 'How can I apply for an authorized Dealership or Stockistship?',
    answer: 'You can submit an application using the "Become an Authorized Dealer" form on the Dealer Network page or reach our sales desk on WhatsApp at +91 8999323908. Our regional team reviews territory availability and responds within 24–48 hours.',
    category: 'Dealership'
  },
  {
    id: 'faq-3',
    question: 'Are ANIMEX formulations safe for pregnant and lactating animals?',
    answer: 'Yes. Our veterinary feed supplements and herbal formulations are manufactured under ISO 9001:2015 and GMP guidelines. Always follow the label dosage or consult your veterinarian for species-specific guidance.',
    category: 'Usage & Safety'
  },
  {
    id: 'faq-4',
    question: 'What is the typical dispatch and delivery timeline for bulk orders?',
    answer: 'Orders from dealers and dairy farms are dispatched from our Kopargaon central depot via road transport and courier partners, typically arriving within 2 to 5 business days across Maharashtra and neighboring states.',
    category: 'Delivery'
  }
];
