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
    subCategories: ['Digestive & Rumenotoric Liquid', 'Probiotic & Digestive Bolus', 'Live Yeast & Rumen Buffer']
  },
  {
    id: 'cat-3',
    name: 'Liver Tonics',
    slug: 'liver-tonics',
    icon: 'Activity',
    subCategories: ['Herbal Liver Tonic', 'Mycotoxin & Feed Shield']
  },
  {
    id: 'cat-4',
    name: 'Mineral Mixtures',
    slug: 'mineral-mixtures',
    icon: 'Sparkles',
    subCategories: ['Chelated Mineral Powder', 'Hoof & Coat Supplements', 'Bypass Fat & Energy Granules']
  },
  {
    id: 'cat-5',
    name: 'Uterine & Fertility Boosters',
    slug: 'uterine-fertility',
    icon: 'Heart',
    subCategories: ['Uterine Cleanser & Restorative', 'Heat Induction & Fertility', 'Retention of Placenta & Prolapse']
  },
  {
    id: 'cat-6',
    name: 'Udder & Mastitis Care',
    slug: 'udder-mastitis-care',
    icon: 'ShieldCheck',
    subCategories: ['Udder Immunity & Vitamin H', 'Mastitis Somatic Cell Bolus']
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
    subCategories: ['Oral Ketosis & Glucose Booster', 'Phosphorus & Hemoglobin Tonic']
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
    subCategories: ['Herbal Immunity & Recovery', 'Herbal Galactagogue & Milk Let-Down']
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
  },
  {
    id: 'dis-5',
    name: 'Low Milk Yield, Fat/SNF Drop & Nutritional Weakness',
    slug: 'nutritional-deficiency-milk-drop',
    summary: 'Declining daily milk volume, low milk fat & SNF percentage, and negative energy balance during peak lactation.',
    symptoms: 'Drop in daily milk output, thin body condition, poor calf growth, lethargy, summer dehydration.',
    category: 'Lactation & Productivity',
    targetAnimals: ['COW', 'BUFFALO', 'GOAT', 'SHEEP', 'POULTRY']
  },
  {
    id: 'dis-6',
    name: 'Mastitis, Udder Swelling & High Somatic Cell Count',
    slug: 'mastitis-udder-inflammation',
    summary: 'Sub-clinical or clinical udder inflammation, weak teat keratin canal, and flaky milk quality.',
    symptoms: 'Hard or swollen quarter, watery or clotted milk, elevated SCC, teat skin cracking.',
    category: 'Udder & Milk Quality',
    targetAnimals: ['COW', 'BUFFALO', 'GOAT']
  },
  {
    id: 'dis-7',
    name: 'Retained Placenta (ROP), Metritis & Repeat Breeding',
    slug: 'uterine-infection-repeat-breeding',
    summary: 'Delayed post-calving placental expulsion, uterine discharge, silent heat, and failed AI conceptions.',
    symptoms: 'Retained placenta after 12 hours, foul uterine lochia, anoestrus / silent estrus, repeat breeding.',
    category: 'Reproductive & Uterine Care',
    targetAnimals: ['COW', 'BUFFALO']
  },
  {
    id: 'dis-8',
    name: 'Ticks, Mites, Internal Worms & FMD Wounds',
    slug: 'ticks-mites-fmd-wounds',
    summary: 'External ectoparasites, gastrointestinal worm burden, anemia, bottle jaw, and open hoof/skin lesions.',
    symptoms: 'Heavy tick infestation, scratching, weight loss, loose dung, maggot or FMD foot/mouth ulcers.',
    category: 'Parasite & Wound Care',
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
      "Prevents post-calving hypocalcemia (milk fever) and downer cow syndrome in high-yielding dairy cows & buffaloes",
      "Maximizes peak milk yield while maintaining natural Fat % and SNF across the entire lactation cycle",
      "Balanced 2:1 Calcium-Phosphorus ratio with Vit. D3 & B12 ensures rapid intestinal mineral absorption",
      "Shatavari (Asparagus racemosus) & Jivanti herbal galactagogues stimulate natural milk let-down cleanly",
      "Strengthens bones, joints, hooves and prevents pica / brittle skeletal fatigue during pregnancy",
      "Zero days milk & meat withdrawal period — 100% safe for continuous daily dairy herd feeding"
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
    "dosage": "Cow, Buffalo & Horse: 100 ml daily orally | Calves & Foals: 40 ml daily | Sheep & Goat: 15–20 ml daily | Poultry (per 100 birds): 50–100 ml in drinking water.",
    "diseases": [
      "milk-fever-hypocalcemia",
      "nutritional-deficiency-milk-drop"
    ],
    "mrp": "₹195 – ₹1,450 (Pack-wise Price)",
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
      "Provides instant ionized calcium surge to prevent parturient paresis (milk fever) immediately around calving",
      "Triple-source slow & fast release calcium keeps blood serum calcium stable for 24+ hours post-parturition",
      "Co-formulated with Magnesium, Potassium & Propylene Glycol to avert ketosis and calving stress collapse",
      "Stimulates rapid post-calving uterine involution and clean expulsion of fetal membranes",
      "Shatavari, Jivanti & herbal bio-enhancers accelerate recovery to peak milk production smoothly",
      "Ready-to-drench ergonomic 300 ml single-dose bottle with zero mixing hassle at calving time"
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
    "dosage": "Dairy Cow & Buffalo: 1 full bottle (300 ml) orally 6–12 hours prior to calving, 1 bottle immediately post-calving, and repeat after 12 hours if required.",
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
    "description": "RUMEN MEX is an advanced bio-active rumenotoric tonic formulated with live rumen buffers, probiotics (Lactobacillus & Yeast), chelated trace minerals, and herbal carminatives (Nux Vomica, Ginger, Black Salt). It swiftly restores normal rumen pH, microbial fermentation, and cud chewing in off-feed livestock.",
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
      "Swiftly restores rumen motility, peristalsis, and healthy cud chewing in anorexic & off-feed cattle",
      "Relieves frothy bloat, recurrent tympany, and toxic acidotic indigestion without harsh laxatives",
      "Live Saccharomyces cerevisiae & Lactobacillus rapidly rebuild beneficial rumen gut flora after antibiotics",
      "Boosts cellulose fiber digestion and volatile fatty acid synthesis for improved milk Fat %",
      "Chelated Cobalt, Copper & Zinc support microbial protein metabolism and appetite recovery",
      "Zero milk withdrawal — safe for pregnant and peak-lactation dairy animals"
    ],
    "ingredients": [
      {
        "name": "Bio-Active Trace Minerals (Co, Cu, Fe, Zn)",
        "quantity": "Chelated Formula"
      },
      {
        "name": "Lactobacillus & Live Yeast Cultures",
        "quantity": "15 Billion CFU"
      },
      {
        "name": "Ginger, Ajwain & Kalmegh Extracts",
        "quantity": "8,500 mg"
      },
      {
        "name": "Black Salt (Sanchal) & Sodium Bicarbonate",
        "quantity": "Rumen Buffer Base"
      },
      {
        "name": "Nux Vomica & Choline Bitartrate",
        "quantity": "Digestive Activators"
      }
    ],
    "dosage": "Large Animals (Cow, Buffalo, Horse): 50–100 ml twice daily for 3–5 days | Calves, Sheep & Goat: 20–30 ml twice daily until appetite normalizes.",
    "diseases": [
      "poor-digestion-bloating",
      "liver-dysfunction-toxin"
    ],
    "mrp": "₹210 – ₹590 (Pack-wise Price)",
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
    "description": "ANIMEX LIV combines clinical hepatoprotective botanicals (Silymarin, Phyllanthus niruri / Bhumi Amla, Kalmegh, Kutki) with Choline Chloride, Vitamin B-Complex, and bio-active Yeast. It detoxifies aflatoxins, regenerates damaged hepatocytes, and sharpens nutrient utilization in dairy cattle, goats, and poultry.",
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
      "Protects and regenerates hepatic cells damaged by feed aflatoxins, fatty liver, and flukes",
      "Neutralizes chemical & medicinal liver load during and after heavy antibiotic or dewormer therapy",
      "Improves bile flow, appetite, feed efficiency, and daily Feed Conversion Ratio (FCR)",
      "Prevents ketosis and early-lactation liver stress in high-yielding dairy cows and buffaloes",
      "Enhances skin coat shine, egg production in poultry, and steady weight gain in calves & goats",
      "100% herbal-nutritional formulation with zero milk or meat withdrawal period"
    ],
    "ingredients": [
      {
        "name": "Bhumi Amla (Phyllanthus niruri) & Kalmegh",
        "quantity": "8,500 mg"
      },
      {
        "name": "Silymarin & Kutki Root Extract",
        "quantity": "4,200 mg"
      },
      {
        "name": "Choline Chloride & Betaine",
        "quantity": "3,000 mg"
      },
      {
        "name": "Vitamin B1, B2, B6 & B12 Complex",
        "quantity": "Fortified Hepato Blend"
      },
      {
        "name": "Bio-Active Yeast Extract Base",
        "quantity": "Enriched Liquid q.s."
      }
    ],
    "dosage": "Cattle & Buffalo: 50 ml twice daily | Calves, Sheep & Goat: 15–20 ml twice daily | Dogs & Cats: 5–10 ml daily | Poultry (per 100 birds): 20–30 ml in drinking water for 5–7 days.",
    "diseases": [
      "liver-dysfunction-toxin",
      "poor-digestion-bloating"
    ],
    "mrp": "₹145 – ₹1,050 (Pack-wise Price)",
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
    "description": "UTRIMEX is a non-hormonal uterine cleanser, ecbolic, and reproductive tonic powered by Ashoka, Harmal, Hirabol, Kalonji, Shatavari, and Uterine Bio-Minerals. Engineered to ensure safe manual-free expulsion of retained placenta (ROP) and rapid post-calving uterine involution.",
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
      "Facilitates gentle, complete expulsion of Retained Placenta (ROP) within hours of calving",
      "Flushes post-calving lochia, blood clots, and infectious uterine debris cleanly without oxytocin risks",
      "Prevents acute metritis, pyometra, and chronic uterine infections causing delayed breeding",
      "Tones uterine musculature rapidly so dairy cows return to timely first post-partum estrus",
      "Improves first-service AI conception rates and reduces costly inter-calving intervals",
      "100% herbal non-hormonal ecbolic — safe during lactation with zero milk drop"
    ],
    "ingredients": [
      {
        "name": "Uterine Herbs (Ashoka, Harmal, Kalonji)",
        "quantity": "Standardized Extracts"
      },
      {
        "name": "Hirabol, Aloe Vera & Methi Extracts",
        "quantity": "4,500 mg"
      },
      {
        "name": "Organic Uterine Tonic Minerals (Zn, Cu)",
        "quantity": "2,500 mg"
      },
      {
        "name": "Shatavari & Jivanti Botanicals",
        "quantity": "3,000 mg"
      },
      {
        "name": "Natural Stabilized Ecbolic Base",
        "quantity": "q.s."
      }
    ],
    "dosage": "Immediately post-calving: 100 ml twice daily for 3–5 days (total 500 ml course) | Retained Placenta (ROP): 200 ml initially, followed by 100 ml twice daily until complete cleaning.",
    "diseases": [
      "uterine-infection-repeat-breeding",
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
    "description": "MILKYMEX-DS™ is a high-potency BIS Type-II chelated area-specific mineral mixture powder reinforced with Bypass Fat, Bypass Protein, Live Yeast, and AD3E Vitamins. Designed to eliminate silent heat, boost peak daily milk yield, raise Fat & SNF %, and maximize calf birth weight.",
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
      "Elevates daily milk yield along with consistent improvement in Milk Fat % and SNF levels",
      "100% glycinate chelated Zinc, Copper, Manganese & Cobalt ensure superior intestinal absorption",
      "Corrects anestrus, silent heat, ovarian cysts, and repeat breeding in dairy cows & buffaloes",
      "Bypass Fat & Live Yeast sustain positive energy balance without ruminal acidosis",
      "Prevents pica (licking mud/walls), bone demineralization, and milk-fever susceptibility",
      "Improves herd immunity, mastitis resistance, and calf immunity during advanced pregnancy"
    ],
    "ingredients": [
      {
        "name": "Calcium & Available Phosphorus",
        "quantity": "240g / 120g per kg"
      },
      {
        "name": "Chelated Zinc, Copper, Cobalt & Manganese",
        "quantity": "High Bio-Available Mix"
      },
      {
        "name": "Bypass Fat & Bypass Protein Complex",
        "quantity": "150g per kg"
      },
      {
        "name": "Vitamin A, Vitamin D3 & Vitamin E",
        "quantity": "7,00,000 IU / 70,000 IU / 250 mg"
      },
      {
        "name": "Live Saccharomyces cerevisiae & Enzymes",
        "quantity": "50 Billion CFU"
      }
    ],
    "dosage": "High-Yielding Cow & Buffalo: 50–100 g daily mixed in concentrate feed | Calves, Goats & Sheep: 20–30 g daily | Bulk Feed Mixing: 1–2 kg per 100 kg cattle mash feed.",
    "diseases": [
      "nutritional-deficiency-milk-drop",
      "bone-weakness-deficiency",
      "uterine-infection-repeat-breeding"
    ],
    "mrp": "₹230 – ₹4,200 (Pack-wise Price)",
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
    "description": "CALCIMEX-BOLUS delivers sustained-release chelated Calcium, Phosphorus, Vitamin D3, Vitamin B12, and Magnesium in convenient blister-packed boluses. Ideal for routine calcium reinforcement during late pregnancy, post-calving recovery, and high-yield dairy lactation.",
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
      "Sustained daily calcium & phosphorus release supports peak lactation milk production",
      "Prevents sub-clinical hypocalcemia, parturient fatigue, and post-calving mineral depletion",
      "High-potency Vitamin D3 and B12 maximize active calcium absorption across the gut wall",
      "Strengthens bone density, pelvic joints, and prevents milk fever recurrence after drenching",
      "Supports growing heifers and heavy-producing buffaloes with zero digestive upset",
      "Foil blister strips protect potency in humid farm conditions — convenient for field vets"
    ],
    "ingredients": [
      {
        "name": "Calcium (Chelated & Bio-Available)",
        "quantity": "2,000 mg"
      },
      {
        "name": "Phosphorus (Ortho-Phosphate)",
        "quantity": "1,000 mg"
      },
      {
        "name": "Vitamin D3 (Cholecalciferol)",
        "quantity": "10,000 IU"
      },
      {
        "name": "Vitamin B12 (Cyanocobalamin)",
        "quantity": "100 mcg"
      },
      {
        "name": "Leptadenia reticulata (Jivanti) & Magnesium",
        "quantity": "150 mg"
      }
    ],
    "dosage": "Cow & Buffalo: 2 Bolus twice daily orally for 5–10 days or throughout peak lactation | Dry Pregnant Cows (last month): 2 Bolus daily.",
    "diseases": [
      "milk-fever-hypocalcemia",
      "bone-weakness-deficiency",
      "nutritional-deficiency-milk-drop"
    ],
    "mrp": "₹180 – ₹820 (Pack-wise Price)",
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
    "description": "UDDER-CARE E+ is a concentrated oral udder-immunity formulation combining high-dose Vitamin H (D-Biotin), Vitamin E, Organic Selenium, Vitamin A, and Zinc-Methionine. Specifically targets mammary epithelial healing, teat keratin plug fortification, and Somatic Cell Count (SCC) reduction.",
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
      "Reinforces teat canal keratin barrier to block environmental mastitis pathogens naturally",
      "Noticeably reduces Somatic Cell Count (SCC) and clears flaky or watery milk quality",
      "Accelerates recovery from udder fibrosis, swollen quarters, and post-mastitis tissue damage",
      "Rich Vitamin H (Biotin) strengthens hoof horn hardness alongside udder skin elasticity",
      "Vitamins E & Organic Selenium boost white blood cell phagocytic defense around calving",
      "Zero antibiotic residue — milk remains 100% saleable to dairies and cooperatives"
    ],
    "ingredients": [
      {
        "name": "Vitamin H (Pure D-Biotin)",
        "quantity": "12.5 mg"
      },
      {
        "name": "Vitamin E (Alpha-Tocopheryl Acetate)",
        "quantity": "1,500 IU"
      },
      {
        "name": "Organic Selenium (Selenomethionine)",
        "quantity": "10 mg"
      },
      {
        "name": "Vitamin A & Vitamin D3",
        "quantity": "50,000 IU / 10,000 IU"
      },
      {
        "name": "Chelated Zinc-Methionine",
        "quantity": "500 mg"
      }
    ],
    "dosage": "Dairy Cow & Buffalo: 10–20 ml daily for 10 days (during mastitis recovery or dry-off) | Goat & Sheep: 5 ml daily orally.",
    "diseases": [
      "mastitis-udder-inflammation",
      "nutritional-deficiency-milk-drop"
    ],
    "mrp": "₹260 – ₹890 (Pack-wise Price)",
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
    "description": "FERTIMEX-HEAT provides balanced amino-acid chelated Copper, Zinc, Cobalt, Manganese, Phosphorus, and Reproductive Vitamins A & E. Scientifically resolves silent estrus, inactive ovaries, and hormonal deficiency behind costly repeat breeding in dairy cattle and buffaloes.",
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
      "Triggers timely, observable behavioral heat in silent-heat and anoestrus cows & heifers",
      "Enhances ovarian follicle maturation and ovum quality for higher first-AI conception rates",
      "Significantly cuts repeat-breeding cycles and prolonged dry period farm losses",
      "Chelated Zinc & Copper strengthen uterine endometrial lining for healthy embryo implantation",
      "100% non-hormonal nutritional formula — avoids hormonal ovarian cysts or shock",
      "Safe co-therapy alongside AI, CIDR, or synchronized dairy breeding protocols"
    ],
    "ingredients": [
      {
        "name": "Chelated Copper Glycinate",
        "quantity": "1,200 mg"
      },
      {
        "name": "Chelated Zinc Glycinate",
        "quantity": "1,500 mg"
      },
      {
        "name": "Chelated Cobalt & Available Phosphorus",
        "quantity": "150 mg / 1,000 mg"
      },
      {
        "name": "Vitamin A & Vitamin E (Reproductive Grade)",
        "quantity": "50,000 IU / 500 IU"
      },
      {
        "name": "Shatavari & Ashwagandha Reproductive Base",
        "quantity": "500 mg"
      }
    ],
    "dosage": "Cow, Buffalo & Heifer: 1 Bolus daily orally for 10–20 consecutive days before expected breeding / AI cycle.",
    "diseases": [
      "uterine-infection-repeat-breeding",
      "nutritional-deficiency-milk-drop"
    ],
    "mrp": "₹240 – ₹660 (Pack-wise Price)",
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
    "description": "PROBIO-RUMEN BOLUS combines 35 Billion CFU of live anaerobic Saccharomyces cerevisiae, Lactobacillus acidophilus, DL-Methionine, Cobalt, and herbal enzymes. Rapidly arrests ruminal acidosis, grain overload, tympany, and antibiotic-induced anorexia.",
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
      "Stabilizes rumen pH immediately during grain engorgement, acidosis, and lush-fodder bloat",
      "Repopulates beneficial cellulolytic microflora killed by oral or injectable antibiotics",
      "Restarts vigorous rumination and cud chewing in dull, off-feed cows and buffaloes",
      "Improves crude fiber breakdown, nutrient assimilation, and daily milk Fat percentage",
      "Contains DL-Methionine & Cobalt to synthesize microbial Vitamin B12 inside the rumen",
      "Convenient scored bolus easily crushed with jaggery or given intact via balling gun"
    ],
    "ingredients": [
      {
        "name": "Saccharomyces cerevisiae (Live Yeast)",
        "quantity": "30 Billion CFU"
      },
      {
        "name": "Lactobacillus acidophilus & sporogenes",
        "quantity": "5 Billion CFU"
      },
      {
        "name": "DL-Methionine & Cobalt Sulphate",
        "quantity": "500 mg / 40 mg"
      },
      {
        "name": "Phytase, Cellulase & Alpha-Amylase",
        "quantity": "1,000 mg"
      },
      {
        "name": "Nux Vomica & Sodium Bicarbonate Buffer",
        "quantity": "850 mg"
      }
    ],
    "dosage": "Cow & Buffalo: 2 Bolus twice daily for 3–5 days | Calves, Goat & Sheep: 1/2 to 1 Bolus daily for 3 days.",
    "diseases": [
      "poor-digestion-bloating",
      "nutritional-deficiency-milk-drop"
    ],
    "mrp": "₹155 – ₹580 (Pack-wise Price)",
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
    "description": "ANIMEX WORM-NIL is a dual-spectrum veterinary anthelmintic oral suspension combining micronized Albendazole IP (25 mg/ml) and Ivermectin IP (1 mg/ml) in a hepatoprotective Silymarin base. Eradicates roundworms, tapeworms, lungworms, and blood-sucking mites without stressful liver shock.",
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
      "Broad-spectrum eradication of adult & larval roundworms, tapeworms (Moniezia), and lungworms",
      "Ivermectin component simultaneously suppresses nasal bots, mange mites, and sucking lice",
      "Eliminates worm-induced calf pot-belly, chronic watery diarrhea, and sub-mandibular edema (bottle jaw)",
      "Protective Silymarin hepato-base safeguards the liver during deworming stress",
      "Boosts daily feed utilization, milk yield recovery post-deworming, and calf growth rate",
      "Micronized suspension prevents nozzle choking and doses accurately across large & small ruminants"
    ],
    "ingredients": [
      {
        "name": "Albendazole IP (Micronized)",
        "quantity": "25 mg / ml (2.5% w/v)"
      },
      {
        "name": "Ivermectin IP",
        "quantity": "1 mg / ml (0.1% w/v)"
      },
      {
        "name": "Silymarin Hepato-Protective Complex",
        "quantity": "5 mg / ml"
      },
      {
        "name": "Palatable Stabilized Oral Suspension Base",
        "quantity": "q.s."
      }
    ],
    "dosage": "Cow, Buffalo, Goat, Sheep & Horse: 1 ml per 3 kg body weight as a single oral drench (i.e., 30 ml per 90 kg, 100 ml for 300 kg cow). Repeat every 90 days; avoid first 45 days of pregnancy.",
    "diseases": [
      "poor-digestion-bloating",
      "ticks-mites-fmd-wounds",
      "liver-dysfunction-toxin"
    ],
    "mrp": "₹75 – ₹1,250 (Pack-wise Price)",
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
    "description": "FLUKEMEX PLUS delivers synergistic Triclabendazole (50 mg/ml) and Ivermectin IP (1 mg/ml) specifically engineered to destroy early immature, migrating immature, and adult stages of Fasciola hepatica (liver flukes) along with amphistomes and nematodes.",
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
      "Kills all 3 life-cycle stages of liver flukes (early immature 2-week larvae through mature adults)",
      "Prevents fatal fascioliasis, hepatitis, bile-duct fibrosis, and bottle jaw in marshy/monsoon areas",
      "Dual Ivermectin action clears Haemonchus blood-sucking stomach worms causing severe anemia",
      "Ideal strategic monsoon & post-monsoon herd drench for sheep, goats, buffaloes & grazing cows",
      "Safe when followed by ANIMEX LIV hepatic tonic to rebuild liver glycogen and milk output",
      "Smooth, uniform micronized oral suspension for stress-free flock and herd drenching"
    ],
    "ingredients": [
      {
        "name": "Triclabendazole (Veterinary Grade)",
        "quantity": "50 mg / ml (5.0% w/v)"
      },
      {
        "name": "Ivermectin IP",
        "quantity": "1 mg / ml (0.1% w/v)"
      },
      {
        "name": "Vit. B12 / Co-Stabilizer Base",
        "quantity": "Enriched q.s."
      },
      {
        "name": "Buffered Aqueous Suspension Base",
        "quantity": "q.s."
      }
    ],
    "dosage": "Cattle & Buffalo: 1 ml per 5 kg body weight (60 ml for 300 kg animal) | Sheep & Goat: 1 ml per 4 kg body weight (10 ml for 40 kg animal) orally as single dose.",
    "diseases": [
      "liver-dysfunction-toxin",
      "ticks-mites-fmd-wounds"
    ],
    "mrp": "₹245 – ₹1,620 (Pack-wise Price)",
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
    "description": "ECTO-GUARD SPRAY is an all-natural botanical ectoparasite repellent & knockdown spray formulated with cold-pressed Neem Azadirachtin, Karanj Seed Oil, Citronella, Lemongrass, and Camphor. Safe for dairy cows, calves, goats, and shed environments without toxic organophosphate poisoning.",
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
      "Knocks down & repels cattle ticks (Boophilus), mange mites, lice, fleas, and biting stable flies",
      "100% herbal non-chemical formula — zero risk of toxic residue or skin irritation during milking",
      "Reduces bloody tick-bite stress and lowers transmission risk of Theileriosis, Babesiosis & Anaplasmosis",
      "Keeps animal skin coat clean, calm, and bite-free so resting cows chew cud and yield more milk",
      "Long-lasting botanical aroma also repels mosquitoes & flies when sprayed on shed walls/floors",
      "Heavy-duty misty trigger sprayer covers underbelly, dewlap, ear bases, and tail switch cleanly"
    ],
    "ingredients": [
      {
        "name": "Neem Azadirachtin Oil (Cold-Pressed)",
        "quantity": "3.0% w/v"
      },
      {
        "name": "Karanj (Pongamia glabra) Seed Oil",
        "quantity": "5.0% w/v"
      },
      {
        "name": "Citronella & Lemongrass Essential Oils",
        "quantity": "2.5% w/v"
      },
      {
        "name": "Camphor & Eucalyptus Botanical Distillate",
        "quantity": "1.5% w/v"
      }
    ],
    "dosage": "External Use Only: Spray uniformly against hair coat direction on ticks, behind ears, dewlap, udder base & legs twice weekly. Also mist shed corners.",
    "diseases": [
      "ticks-mites-fmd-wounds"
    ],
    "mrp": "₹210 – ₹380 (Pack-wise Price)",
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
    "description": "ANIMEX HEAL-SPRAY is an advanced broad-spectrum herbal antiseptic, anti-maggot, and tissue-regenerating wound spray powered by Devadaru (Cedrus deodara), Eucalyptus, Neem, Karanj, and Curcuma longa (Turmeric) oils. Provides fast, non-stinging relief on FMD lesions, maggot wounds, and surgical incisions.",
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
      "Accelerates rapid epithelization in Foot-and-Mouth Disease (FMD) mouth/hoof lesions & yoke galls",
      "Flushes out screw-worm maggots cleanly and prevents fly egg-laying on open traumatic wounds",
      "Forms a breathable protective antimicrobial film over dehorning, castration, and naval wounds",
      "Gentle herbal base promotes quick healing on cracked teats and udder skin scratches",
      "Non-staining botanical oil base avoids toxic chemical burn or harsh tissue necrosis",
      "360-degree fine aerosol spray valve reaches deep hoof clefts and interdigital sores effortlessly"
    ],
    "ingredients": [
      {
        "name": "Devadaru (Cedrus deodara) Oil",
        "quantity": "10.0% w/v"
      },
      {
        "name": "Eucalyptus & Neem Bark Oil",
        "quantity": "8.0% w/v"
      },
      {
        "name": "Karanj Oil & Curcuma longa (Turmeric)",
        "quantity": "5.0% w/v"
      },
      {
        "name": "Camphor & Propellant Solvent Base",
        "quantity": "Antiseptic q.s."
      }
    ],
    "dosage": "External Application Only: Gently clean wound/hoof debris with sterile water or dilute antiseptic, shake can well, and spray evenly twice daily until complete healing.",
    "diseases": [
      "ticks-mites-fmd-wounds",
      "mastitis-udder-inflammation"
    ],
    "mrp": "₹165 – ₹340 (Pack-wise Price)",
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
    "description": "COOLMEX-C blends heat-stable micro-encapsulated Vitamin C (Ascorbic Acid), Betaine Anhydrous (natural osmolyte), Potassium, Sodium, Citrate, and rapid energy Dextrose. Engineered to prevent heat stroke, summer panting, dehydration, and seasonal milk drop in livestock & poultry.",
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
      "Rapidly lowers body heat stress, open-mouth panting, and heat-stroke mortality in hot summers",
      "Betaine Anhydrous preserves cellular osmotic water balance during extreme dehydration & fever",
      "Stops sudden summer milk volume drop and maintains dairy feed intake cleanly",
      "Coated Vitamin C reduces cortisol spikes caused by transport, crowding, and vaccination",
      "Restores blood pH & lost sodium-potassium electrolytes quickly during scouring/diarrhea",
      "100% water-soluble micro-crystalline powder dissolves cleanly in troughs and poultry nipples"
    ],
    "ingredients": [
      {
        "name": "Vitamin C (Heat-Stable Coated)",
        "quantity": "10,000 mg"
      },
      {
        "name": "Betaine Anhydrous (Natural Osmolyte)",
        "quantity": "15,000 mg"
      },
      {
        "name": "Sodium Citrate, Chloride & Potassium",
        "quantity": "Balanced Electrolyte Salts"
      },
      {
        "name": "Dextrose Monohydrate & Magnesium",
        "quantity": "Energy Base q.s."
      }
    ],
    "dosage": "Cow & Buffalo: 50 g daily dissolved in cool drinking water or feed | Sheep, Goat & Calves: 15–20 g daily | Poultry: 100 g per 1,000 birds in drinking water during hot afternoons.",
    "diseases": [
      "nutritional-deficiency-milk-drop",
      "poor-digestion-bloating"
    ],
    "mrp": "₹215 – ₹1,750 (Pack-wise Price)",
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
    "description": "ENERGEX-PG is an ultra-concentrated glucogenic energy solution containing USP-grade Propylene Glycol (85% w/v), Niacinamide (Vitamin B3), Cobalt, and Vitamin B12. Quickly reverses Negative Energy Balance (NEB), clinical ketosis, pregnancy toxemia, and post-calving appetite loss.",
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
      "Immediately elevates blood glucose via ruminal propionate without causing lactic acidosis",
      "Clears acetone breath, sluggishness, and ketotic milk drop in newly calved dairy cows",
      "Prevents fatty liver infiltration by halting excessive adipose fat breakdown post-calving",
      "High-dose Niacinamide (Vit. B3) supports hepatic lipid clearance and boosts early milk peak",
      "Essential crisis-management drench for twin-bearing pregnant ewes/does with pregnancy toxemia",
      "Safe during transition period (10 days pre-calving through 30 days post-calving)"
    ],
    "ingredients": [
      {
        "name": "Propylene Glycol (USP Glucogenic Grade)",
        "quantity": "85% w/v"
      },
      {
        "name": "Niacinamide (Vitamin B3)",
        "quantity": "5,000 mg"
      },
      {
        "name": "Cobalt Sulphate & Vitamin B12",
        "quantity": "120 mg / 500 mcg"
      },
      {
        "name": "Stabilized Energy Synergist Base",
        "quantity": "q.s."
      }
    ],
    "dosage": "Acute Ketosis / Downer Recovery: 200 ml orally twice daily for 3–5 days | Transition Prevention: 100 ml daily from 7 days pre-calving to 14 days post-calving | Sheep & Goat: 40–60 ml twice daily.",
    "diseases": [
      "milk-fever-hypocalcemia",
      "liver-dysfunction-toxin",
      "nutritional-deficiency-milk-drop"
    ],
    "mrp": "₹320 – ₹590 (Pack-wise Price)",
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
    "description": "CALF-GROW PRO is a complete early-life pediatric nutrition tonic formulated with L-Lysine, DL-Methionine, Colostrum Immunoglobulins-support Zinc, Iron, and Vitamins A-D3-E-B12. Bridges the maternal immunity gap and accelerates frame, muscle, and organ development in dairy calves.",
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
      "Bridges early-life immunity gap and strengthens calf resistance against scours and pneumonia",
      "Essential amino acids L-Lysine & DL-Methionine fuel rapid muscle mass and daily weight gain",
      "Prevents neonatal nutritional anemia and hair-coat roughness with organic Iron & Zinc",
      "Brings dairy heifers to optimum breeding body weight 2–3 months ahead of standard schedule",
      "Supports healthy rumen papillae adaptation alongside starter creep feed and milk",
      "Pleasant vanilla-herbal palatability ensures zero rejection in newborn milk pails"
    ],
    "ingredients": [
      {
        "name": "L-Lysine & DL-Methionine (Amino Acids)",
        "quantity": "3,000 mg"
      },
      {
        "name": "Vitamins A, D3, E & B12 Complex",
        "quantity": "High Pediatric Potency"
      },
      {
        "name": "Chelated Iron, Zinc & Copper",
        "quantity": "1,200 mg"
      },
      {
        "name": "Colostrum Bio-Actives & Yeast Nucleotides",
        "quantity": "1,000 mg"
      }
    ],
    "dosage": "Newborn Calves (Week 1–4): 15 ml daily mixed in warm milk/water | Growing Calves & Heifers: 25–30 ml daily orally | Goat Kids & Lambs: 5 ml daily.",
    "diseases": [
      "bone-weakness-deficiency",
      "nutritional-deficiency-milk-drop",
      "poor-digestion-bloating"
    ],
    "mrp": "₹210 – ₹1,680 (Pack-wise Price)",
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
    "description": "GOAT-FAT GOLD is a specialized small-ruminant metabolic tonic engineered for Osmanabadi, Sirohi, Boer, Black Bengal, and commercial stall-fed goat & sheep units. Combines amino-acid chelated trace minerals, Choline, B-Complex, Shatavari, and Guduchi to optimize daily meat & milk performance.",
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
      "Accelerates healthy lean weight gain and dressing percentage in stall-fed bucks & lambs",
      "Stimulates strong green-fodder and concentrate appetite after deworming or seasonal change",
      "Boosts lactating doe milk yield to support vigorous growth in twin and triplet kids",
      "Chelated Zinc & Copper maintain thick, glossy skin coat and sturdy hooves cleanly",
      "Guduchi & Shatavari extracts fortify herd immunity against PPR-stress and monsoon colds",
      "Economical low daily dose easy to drench via dosing gun or mix in drinking water"
    ],
    "ingredients": [
      {
        "name": "Chelated Trace Minerals (Zn, Cu, Co, Fe)",
        "quantity": "Small Ruminant Blend"
      },
      {
        "name": "Choline Chloride, L-Lysine & Methionine",
        "quantity": "2,500 mg"
      },
      {
        "name": "Shatavari, Guduchi & Ashwagandha",
        "quantity": "2,000 mg"
      },
      {
        "name": "Vitamins A, D3, E & B-Complex",
        "quantity": "Fortified Tonic Base"
      }
    ],
    "dosage": "Adult Goats & Sheep: 10–20 ml daily orally | Fattening Bucks / Rams: 20 ml daily | Growing Kids & Lambs (>1 month): 5–10 ml daily.",
    "diseases": [
      "nutritional-deficiency-milk-drop",
      "poor-digestion-bloating",
      "bone-weakness-deficiency"
    ],
    "mrp": "₹185 – ₹1,450 (Pack-wise Price)",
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
    "description": "POULTRY-BROIL VITA delivers a highly concentrated, 100% water-soluble matrix of Vitamins A, D3, E, K, C, and limiting essential amino acids L-Lysine & DL-Methionine. Engineered for commercial broilers, growers, and breeders to minimize early chick mortality and achieve lower FCR.",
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
      "Optimizes Feed Conversion Ratio (FCR) and achieves uniform target market weight faster",
      "Protects day-old chicks from early yolk-sac stress, debeaking shock, and vaccine reactions",
      "Balanced Vitamins A, D3 & E fortify respiratory mucosal immunity against CRD & viral threats",
      "Vitamin K3 strengthens capillary integrity and prevents hemorrhagic gut/cocci blood loss",
      "Complete zero-sediment water solubility — safe for nipple drinkers and bell waterers",
      "Boosts breeder flock fertility, hatchability, and day-old chick vigor cleanly"
    ],
    "ingredients": [
      {
        "name": "Vitamin A & Vitamin D3",
        "quantity": "12,00,000 IU / 2,00,000 IU"
      },
      {
        "name": "Vitamin E & Vitamin K3",
        "quantity": "2,500 mg / 500 mg"
      },
      {
        "name": "L-Lysine & DL-Methionine",
        "quantity": "3,500 mg"
      },
      {
        "name": "Vitamin C & Electrolytic Synergists",
        "quantity": "1,500 mg"
      }
    ],
    "dosage": "Chicks (Week 1–2): 5–10 ml per 100 birds in drinking water | Broilers, Growers & Layers: 10–20 ml per 100 birds daily for 5–7 days every month.",
    "diseases": [
      "nutritional-deficiency-milk-drop",
      "liver-dysfunction-toxin"
    ],
    "mrp": "₹240 – ₹1,920 (Pack-wise Price)",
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
    "description": "EGG-MAX LAYER MINERAL is a precision-formulated poultry layer & breeder mineral-vitamin premix containing 32% bio-available Calcium, 8% Phosphorus, Manganese, Zinc, Copper, and stabilized Vitamin D3. Eliminates shell-less, hairline-cracked eggs and cage-layer fatigue.",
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
      "Drastically cuts breakages, soft-shelled eggs, and hair-line cracks during handling & transit",
      "Sustains peak hen-day egg production (%) well beyond 72+ weeks of laying cycle",
      "Prevents cage layer fatigue, wing/keel bone brittleness, and calcium exhaustion",
      "Chelated Manganese & Zinc build dense eggshell cuticle pores for clean grading",
      "Enhances shell quality and embryonic skeletal viability in commercial breeder farms",
      "Free-flowing dustless premix disperses uniformly in mash & crumble poultry feeds"
    ],
    "ingredients": [
      {
        "name": "Bio-Available Calcium (Double Grade)",
        "quantity": "32.0%"
      },
      {
        "name": "Available Phosphorus",
        "quantity": "8.0%"
      },
      {
        "name": "Chelated Manganese, Zinc & Copper",
        "quantity": "4,500 mg / kg"
      },
      {
        "name": "Stabilized Vitamin D3 & Vitamin E",
        "quantity": "Layer Standard Blend"
      }
    ],
    "dosage": "Commercial Layers & Breeders: Mix uniformly 1 to 2 kg per 100 kg of finished poultry mash feed continuously throughout laying period.",
    "diseases": [
      "bone-weakness-deficiency",
      "nutritional-deficiency-milk-drop"
    ],
    "mrp": "₹195 – ₹3,600 (Pack-wise Price)",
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
    "description": "IMMUNO-HERB concentrates potent standardized extracts of Ashwagandha (Withania somnifera), Tulsi (Ocimum sanctum), Giloy (Tinospora cordifolia), and natural Amla Vitamin C. Protects livestock, poultry, and pets against viral/bacterial stress, seasonal chill, and post-illness weakness.",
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
      "Stimulates macrophage & lymphocyte immune response to defend herds against seasonal diseases",
      "Lowers stress cortisol spikes during vaccination, transport, calving, and monsoon weather shifts",
      "Accelerates convalescence and restores normal appetite after viral fever, FMD, or lumpy skin stress",
      "Enhances vaccine antibody titres when given 3 days before and after scheduled herd vaccination",
      "Protects liver vitality alongside natural antioxidant Vitamin C from Amla extract",
      "100% pure standardized botanicals — zero antibiotic, steroid, or chemical residue in milk"
    ],
    "ingredients": [
      {
        "name": "Ashwagandha (Withania somnifera)",
        "quantity": "2,500 mg"
      },
      {
        "name": "Tulsi (Ocimum sanctum) Extract",
        "quantity": "1,500 mg"
      },
      {
        "name": "Giloy (Tinospora cordifolia) Stem Extract",
        "quantity": "1,500 mg"
      },
      {
        "name": "Amla (Emblica officinalis) Natural Vit. C",
        "quantity": "1,500 mg"
      }
    ],
    "dosage": "Cow & Buffalo: 50 ml daily orally | Calves, Sheep & Goat: 15–20 ml daily | Dogs & Cats: 5 ml daily | Poultry: 15–20 ml per 100 birds in drinking water.",
    "diseases": [
      "liver-dysfunction-toxin",
      "nutritional-deficiency-milk-drop"
    ],
    "mrp": "₹190 – ₹1,520 (Pack-wise Price)",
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
    "description": "HOOF & COAT BIOTIN+ is a specialized keratin-repair granular supplement powered by high-strength pure D-Biotin, Amino-Acid Chelated Zinc-Methionine, Organic Copper, and MSM. Resolves hoof horn cracking, sole ulcers, digital dermatitis, and lameness on concrete dairy floors.",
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
      "Hardens hoof horn keratin and prevents white-line disease, sole ulcers, and foot rot",
      "Significantly accelerates recovery from painful FMD hoof lesions and lameness on concrete sheds",
      "Zinc-Methionine & Organic Copper regenerate dull, flaky skin and promote lustrous hair coat",
      "Reduces reproductive culling losses caused by painful chronic lameness in heavy dairy cows",
      "Strengthens teat canal keratin plug simultaneously as natural bonus defense against mastitis",
      "Highly palatable molasses-herb coated granules mix seamlessly in daily dairy & equine rations"
    ],
    "ingredients": [
      {
        "name": "D-Biotin (Pure Pharmaceutical Grade)",
        "quantity": "20 mg per 10 g"
      },
      {
        "name": "Zinc-Methionine Chelate",
        "quantity": "3,000 mg"
      },
      {
        "name": "Organic Copper & Manganese Chelate",
        "quantity": "1,200 mg"
      },
      {
        "name": "DL-Methionine & Methylsulfonylmethane (MSM)",
        "quantity": "1,500 mg"
      }
    ],
    "dosage": "Heavy Dairy Cows, Buffaloes & Horses: 10–20 g daily top-dressed on feed (double dose 30 g daily for acute hoof cracks/lameness) | Dogs & Calves: 5 g daily.",
    "diseases": [
      "bone-weakness-deficiency",
      "ticks-mites-fmd-wounds",
      "mastitis-udder-inflammation"
    ],
    "mrp": "₹310 – ₹2,550 (Pack-wise Price)",
    "storageInfo": "Keep container tightly closed in a cool, dry place. Shelf Life: 24 Months."
  },
  {
    "id": "prod-23",
    "title": "MASTI-SHIELD BOLUS (Udder Immunity & Somatic Cell Bolus)",
    "slug": "masti-shield-bolus",
    "sku": "AMX-MAST-23",
    "category": "Udder & Mastitis Care",
    "subCategory": "Mastitis Somatic Cell Bolus",
    "summary": "Trisodium Citrate, Potassium Iodide, Serratiopeptidase & Vitamin E-Selenium Bolus for Subclinical Mastitis & Udder Swelling.",
    "description": "MASTI-SHIELD BOLUS is a specialized oral intramammary defense bolus combining Trisodium Citrate (restores milk pH & citrate balance), Potassium Iodide (clears udder fibrosis), Serratiopeptidase enzymes, Vitamin E, and Organic Selenium. Rapidly reduces high Somatic Cell Count (SCC), udder inflammation, and flaky/watery milk.",
    "targetAnimals": [
      "COW",
      "BUFFALO",
      "GOAT"
    ],
    "isFeatured": true,
    "isBestSeller": false,
    "image": "/images/animex-masti-shield.jpg",
    "images": [
      "/images/animex-masti-shield.jpg",
      "/images/angles/masti-shield-bolus-side.jpg",
      "/images/angles/masti-shield-bolus-angle34.jpg",
      "/images/angles/masti-shield-bolus-top.jpg",
      "/images/angles/masti-shield-bolus-back.jpg"
    ],
    "videoUrl": "/videos/dairy-cow-nutrition.mp4",
    "variants": [
      "4 Bolus Strip",
      "20 Bolus Pack",
      "40 Bolus Box"
    ],
    "variantMrps": {
      "4 Bolus Strip": "₹165",
      "20 Bolus Pack": "₹760",
      "40 Bolus Box": "₹1,450"
    },
    "benefits": [
      "Restores optimal citrate level inside mammary gland to clear blood clots, flakes, and watery milk",
      "Significantly lowers Somatic Cell Count (SCC) in subclinical and post-antibiotic mastitis recovery",
      "Serratiopeptidase fibrinolytic enzymes resolve acute udder hardness, edema, and fibrotic quarters",
      "Vitamin E & Organic Selenium boost neutrophil engulfment of mastitis bacteria inside the udder",
      "Zero milk withdrawal or antibiotic residue — completely safe alongside routine lactating diets",
      "Convenient silver foil 4-bolus strip keeps active citrates and vitamins moisture-free cleanly"
    ],
    "ingredients": [
      {
        "name": "Trisodium Citrate (Milk pH Restorer)",
        "quantity": "1,500 mg"
      },
      {
        "name": "Potassium Iodide & Chelated Zinc",
        "quantity": "120 mg / 350 mg"
      },
      {
        "name": "Serratiopeptidase Enzyme Complex",
        "quantity": "50 mg"
      },
      {
        "name": "Vitamin E, Organic Selenium & Biotin",
        "quantity": "500 IU / 5 mg"
      }
    ],
    "dosage": "Dairy Cow & Buffalo: 2 Bolus twice daily orally with jaggery for 5 days (or alongside veterinary mastitis therapy) | Goats: 1 Bolus daily for 5 days.",
    "diseases": [
      "mastitis-udder-inflammation",
      "nutritional-deficiency-milk-drop"
    ],
    "mrp": "₹165 – ₹1,450 (Pack-wise Price)",
    "storageInfo": "Store blister pack in a cool, dry place below 25°C. Shelf Life: 24 Months."
  },
  {
    "id": "prod-24",
    "title": "MILK-LET GOLD (Herbal Galactagogue & Peak Milk Enhancer)",
    "slug": "milk-let-drop-tonic",
    "sku": "AMX-MLKL-24",
    "category": "Herbal Veterinary Products",
    "subCategory": "Herbal Galactagogue & Milk Let-Down",
    "summary": "Pure Standardized Shatavari, Jivanti, Leptadenia & Ashwagandha Liquid Galactagogue for Natural Milk Let-Down & Peak Lactation.",
    "description": "MILK-LET GOLD delivers high-strength herbal phyto-galactagogues Shatavari (Asparagus racemosus), Jivanti (Leptadenia reticulata), Methi, and Ashwagandha in a palatable liquid base. Stimulates oxytocin-free natural milk let-down and sustains peak milk output across cattle, buffaloes, and dairy goats.",
    "targetAnimals": [
      "COW",
      "BUFFALO",
      "GOAT",
      "SHEEP"
    ],
    "isFeatured": true,
    "isBestSeller": true,
    "image": "/images/animex-milk-let.jpg",
    "images": [
      "/images/animex-milk-let.jpg",
      "/images/angles/milk-let-drop-tonic-side.jpg",
      "/images/angles/milk-let-drop-tonic-angle34.jpg",
      "/images/angles/milk-let-drop-tonic-top.jpg",
      "/images/angles/milk-let-drop-tonic-back.jpg"
    ],
    "videoUrl": "/videos/dairy-cow-nutrition.mp4",
    "variants": [
      "500 ml Bottle",
      "1 Litre Bottle",
      "5 Litre Can"
    ],
    "variantMrps": {
      "500 ml Bottle": "₹215",
      "1 Litre Bottle": "₹395",
      "5 Litre Can": "₹1,750"
    },
    "benefits": [
      "Naturally stimulates mammary alveolar secretion for smooth milk let-down without hormone injections",
      "Recovers sudden milk drop triggered by calf loss, weaning stress, transport, or harsh weather",
      "Jivanti & Shatavari support healthy udder blood circulation and sustained 300-day lactation curves",
      "Helps boost milk fat and total solid output safely when fed alongside balanced cattle rations",
      "Calms anxious first-calf heifers during initial milking training without chemical sedatives",
      "100% pure standardized botanicals — completely safe in pregnant and lactating dairy herds"
    ],
    "ingredients": [
      {
        "name": "Shatavari (Asparagus racemosus) Extract",
        "quantity": "3,000 mg"
      },
      {
        "name": "Jivanti (Leptadenia reticulata)",
        "quantity": "2,500 mg"
      },
      {
        "name": "Ashwagandha & Trigonella (Methi)",
        "quantity": "1,800 mg"
      },
      {
        "name": "Bhumiamla & Bio-Herbal Carrier Base",
        "quantity": "q.s."
      }
    ],
    "dosage": "Cow & Buffalo: 50 ml twice daily orally mixed in feed or water for 10–15 days monthly | Goats & Sheep: 15–20 ml daily.",
    "diseases": [
      "nutritional-deficiency-milk-drop",
      "mastitis-udder-inflammation"
    ],
    "mrp": "₹215 – ₹1,750 (Pack-wise Price)",
    "storageInfo": "Shake bottle well before pouring. Store in a cool place away from direct sunlight. Shelf Life: 24 Months."
  },
  {
    "id": "prod-25",
    "title": "PHOS-TONE ORAL (Phosphorus + Methylcobalamin Metabolic Liquid)",
    "slug": "phos-tone-oral",
    "sku": "AMX-PHOS-25",
    "category": "Metabolic & Energy Boosters",
    "subCategory": "Phosphorus & Hemoglobin Tonic",
    "summary": "Highly Bio-Available Sodium Acid Phosphate, Vitamin B12, Zinc & Cobalt Metabolic Liquid for Pica, Infertility & Post-Calving Weakness.",
    "description": "PHOS-TONE ORAL provides rapidly absorbable organic phosphorus combined with Methylcobalamin (Vit. B12), Chelated Zinc, and Cobalt. Quickly resolves chronic pica (licking mud/walls), red-water recovery weakness, delayed heat cycles, and muscular fatigue in dairy animals and horses.",
    "targetAnimals": [
      "COW",
      "BUFFALO",
      "HORSE",
      "GOAT",
      "SHEEP"
    ],
    "isFeatured": false,
    "isBestSeller": false,
    "image": "/images/animex-phos-tone.jpg",
    "images": [
      "/images/animex-phos-tone.jpg",
      "/images/angles/phos-tone-oral-side.jpg",
      "/images/angles/phos-tone-oral-angle34.jpg",
      "/images/angles/phos-tone-oral-top.jpg",
      "/images/angles/phos-tone-oral-back.jpg"
    ],
    "videoUrl": "/videos/liquid-formulation-assay.mp4",
    "variants": [
      "500 ml Bottle",
      "1 Litre Bottle",
      "5 Litre Can"
    ],
    "variantMrps": {
      "500 ml Bottle": "₹265",
      "1 Litre Bottle": "₹490",
      "5 Litre Can": "₹2,150"
    },
    "benefits": [
      "Replenishes depleted plasma phosphorus rapidly to stop pica (soil, bone & plastic eating)",
      "Supports ovarian energy ATP synthesis to trigger timely estrus heat and healthy conception",
      "Essential oral support during post-babesiosis / red-water hemoglobinuria recovery",
      "Vitamin B12 & Cobalt optimize propionate energy metabolism and red blood cell regeneration",
      "Non-irritating oral formulation avoids injection abscesses while matching clinical efficacy",
      "Ergonomic easy-pour handle bottle allows quick field dosing across large dairy herds"
    ],
    "ingredients": [
      {
        "name": "Bio-Available Phosphorus Complex",
        "quantity": "15,000 mg"
      },
      {
        "name": "Methylcobalamin (Vitamin B12)",
        "quantity": "1,000 mcg"
      },
      {
        "name": "Chelated Zinc & Elemental Cobalt",
        "quantity": "800 mg / 100 mg"
      },
      {
        "name": "Energy Co-Factor Base",
        "quantity": "q.s."
      }
    ],
    "dosage": "Cattle, Buffalo & Horse: 50–100 ml daily orally for 7–10 days | Calves, Sheep & Goat: 20–30 ml daily.",
    "diseases": [
      "bone-weakness-deficiency",
      "infertility-anestrus",
      "milk-fever-hypocalcemia"
    ],
    "mrp": "₹265 – ₹2,150 (Pack-wise Price)",
    "storageInfo": "Store in a cool, dry place below 25°C. Keep cap tightly closed. Shelf Life: 24 Months."
  },
  {
    "id": "prod-26",
    "title": "YEAST-PLUS RUMEN POWDER (Live Yeast Culture + MOS + Buffers)",
    "slug": "yeast-plus-rumen-powder",
    "sku": "AMX-YEST-26",
    "category": "Rumen & Gut Health",
    "subCategory": "Live Yeast & Rumen Buffer",
    "summary": "High-Potency Saccharomyces cerevisiae (10B CFU), MOS Prebiotics, Digestive Enzymes & Bio-Buffers for High-Yield Dairy Rumen Stability.",
    "description": "YEAST-PLUS RUMEN POWDER combines thermo-stable live Saccharomyces cerevisiae yeast culture (10 Billion CFU), Mannan Oligosaccharides (MOS), Aspergillus digestive enzymes, and balanced buffers. Maximizes dry matter intake (DMI), fiber digestion, and rumen pH stability in high-grain dairy diets.",
    "targetAnimals": [
      "COW",
      "BUFFALO",
      "GOAT",
      "SHEEP"
    ],
    "isFeatured": false,
    "isBestSeller": false,
    "image": "/images/animex-yeast-plus.jpg",
    "images": [
      "/images/animex-yeast-plus.jpg",
      "/images/angles/yeast-plus-rumen-powder-side.jpg",
      "/images/angles/yeast-plus-rumen-powder-angle34.jpg",
      "/images/angles/yeast-plus-rumen-powder-top.jpg",
      "/images/angles/yeast-plus-rumen-powder-back.jpg"
    ],
    "videoUrl": "/videos/dairy-cow-nutrition.mp4",
    "variants": [
      "500 g Jar",
      "1 kg Jar",
      "5 kg Bucket"
    ],
    "variantMrps": {
      "500 g Jar": "₹225",
      "1 kg Jar": "₹420",
      "5 kg Bucket": "₹1,880"
    },
    "benefits": [
      "Scavenges excess oxygen inside rumen to multiply cellulolytic fiber-digesting microflora",
      "Prevents Sub-Acute Ruminal Acidosis (SARA), loose dung, and laminitis on concentrate feeds",
      "MOS prebiotics bind harmful gut pathogens and reinforce intestinal mucosal barrier",
      "Boosts dry matter intake cleanly by 8–12% during early lactation peak and summer months",
      "Enhances acetate-to-propionate volatile fatty acid ratio to lift milk fat % and SNF",
      "Free-flowing dustless powder blends effortlessly into TMR and farm feed concentrates"
    ],
    "ingredients": [
      {
        "name": "Saccharomyces cerevisiae (Live Yeast)",
        "quantity": "10 Billion CFU"
      },
      {
        "name": "Mannan Oligosaccharides (MOS Prebiotic)",
        "quantity": "2,500 mg"
      },
      {
        "name": "Rumen pH Buffers & Niacin",
        "quantity": "Fortified Base"
      },
      {
        "name": "Cellulase & Amylase Enzyme Matrix",
        "quantity": "Standardized"
      }
    ],
    "dosage": "Cow & Buffalo: 25–50 g daily mixed in daily ration | Calves, Goats & Sheep: 10–15 g daily | Bulk TMR Mix: 1–2 kg per ton of feed.",
    "diseases": [
      "poor-digestion-bloating",
      "nutritional-deficiency-milk-drop"
    ],
    "mrp": "₹225 – ₹1,880 (Pack-wise Price)",
    "storageInfo": "Seal jar tightly after use to preserve live yeast viability. Store cool & dry. Shelf Life: 24 Months."
  },
  {
    "id": "prod-27",
    "title": "TOXIN-BIND ULTRA (Mycotoxin & Hepatic Feed Shield)",
    "slug": "toxin-bind-ultra",
    "sku": "AMX-TOXN-27",
    "category": "Liver Tonics",
    "subCategory": "Mycotoxin & Feed Shield",
    "summary": "Broad-Spectrum HSCAS Aluminosilicates (65%), MOS Prebiotics, Activated Charcoal & Herbal Hepatoprotectives Feed Toxin Binder.",
    "description": "TOXIN-BIND ULTRA protects dairy cattle, buffaloes, and poultry against deadly Aflatoxin, Ochratoxin, T-2 toxin, and Zearalenone contamination in stored maize, cottonseed cake, and silage. Selectively binds polar & non-polar mycotoxins without locking away vital vitamins or trace minerals.",
    "targetAnimals": [
      "COW",
      "BUFFALO",
      "POULTRY",
      "GOAT",
      "SHEEP",
      "PIG"
    ],
    "isFeatured": false,
    "isBestSeller": false,
    "image": "/images/animex-toxin-bind.jpg",
    "images": [
      "/images/animex-toxin-bind.jpg",
      "/images/angles/toxin-bind-ultra-side.jpg",
      "/images/angles/toxin-bind-ultra-angle34.jpg",
      "/images/angles/toxin-bind-ultra-top.jpg",
      "/images/angles/toxin-bind-ultra-back.jpg"
    ],
    "videoUrl": "/videos/quality-control-lab.mp4",
    "variants": [
      "1 kg Pack",
      "5 kg Bucket",
      "25 kg Bag"
    ],
    "variantMrps": {
      "1 kg Pack": "₹195",
      "5 kg Bucket": "₹880",
      "25 kg Bag": "₹3,950"
    },
    "benefits": [
      "Irreversibly adsorbs Aflatoxin B1, Ochratoxin, and Trichothecenes inside gastrointestinal tract",
      "Prevents unexplained milk yield slump, silent heat, and fatty liver caused by fungal feed spores",
      "Selectively traps mycotoxins while sparing bio-available vitamins, amino acids, and minerals",
      "MOS cell-wall glucans trap E. coli & Salmonella and stimulate vaccine immune titres",
      "Herbal hepatoprotectives aid bile detoxification and restore bright feed intake cleanly",
      "Essential year-round safeguard for monsoon silage, damp bhusa, and compounded pellet feeds"
    ],
    "ingredients": [
      {
        "name": "Hydrated Sodium Calcium Aluminosilicate (HSCAS)",
        "quantity": "65.0%"
      },
      {
        "name": "MOS Yeast Cell Wall & Organic Acids",
        "quantity": "15.0%"
      },
      {
        "name": "Medicinal Activated Carbon & Oxine Complex",
        "quantity": "10.0%"
      },
      {
        "name": "Standardized Herbal Hepatoprotectives",
        "quantity": "10.0%"
      }
    ],
    "dosage": "Cattle & Buffalo: 50–100 g per animal daily mixed in feed | Goats & Sheep: 15–20 g daily | Poultry & Swine Feed: 1–2 kg per ton of complete feed.",
    "diseases": [
      "liver-dysfunction-toxin",
      "poor-digestion-bloating",
      "infertility-anestrus"
    ],
    "mrp": "₹195 – ₹3,950 (Pack-wise Price)",
    "storageInfo": "Store in a dry warehouse away from moisture. Seal bucket/bag tightly. Shelf Life: 24 Months."
  },
  {
    "id": "prod-28",
    "title": "HEMO-BOOST IRON+ (Chelated Haemoglobin & Stamina Liquid)",
    "slug": "hemo-boost-iron-tonic",
    "sku": "AMX-HEMO-28",
    "category": "Metabolic & Energy Boosters",
    "subCategory": "Phosphorus & Hemoglobin Tonic",
    "summary": "High-Absorption Ferrous Gluconate, Chelated Copper, Cobalt, Folic Acid & Vitamin B12 Hematinic Liquid for Anemia & Recovery.",
    "description": "HEMO-BOOST IRON+ is a concentrated hematinic & blood-builder formulation engineered to combat parasitic anemia, tick fever (Theileriosis/Babesiosis) weakness, post-parturition blood loss, and poor stamina. Combines chelated iron with essential erythropoietic co-factors Copper, Cobalt, Folic Acid, and B12.",
    "targetAnimals": [
      "COW",
      "BUFFALO",
      "HORSE",
      "GOAT",
      "SHEEP",
      "PET"
    ],
    "isFeatured": false,
    "isBestSeller": false,
    "image": "/images/animex-hemo-boost.jpg",
    "images": [
      "/images/animex-hemo-boost.jpg",
      "/images/angles/hemo-boost-iron-tonic-side.jpg",
      "/images/angles/hemo-boost-iron-tonic-angle34.jpg",
      "/images/angles/hemo-boost-iron-tonic-top.jpg",
      "/images/angles/hemo-boost-iron-tonic-back.jpg"
    ],
    "videoUrl": "/videos/liquid-formulation-assay.mp4",
    "variants": [
      "500 ml Bottle",
      "1 Litre Bottle",
      "5 Litre Can"
    ],
    "variantMrps": {
      "500 ml Bottle": "₹230",
      "1 Litre Bottle": "₹430",
      "5 Litre Can": "₹1,920"
    },
    "benefits": [
      "Rapidly elevates hemoglobin (Hb%) and PCV counts after tick fever, blood protozoa & heavy worms",
      "Ferrous Gluconate delivers gentle GI absorption without black stools or stomach irritation",
      "Folic Acid, Cobalt & Vitamin B12 accelerate bone-marrow red blood cell maturation cleanly",
      "Chelated Copper activates iron mobilization for rapid energy & pink mucous membranes",
      "Restores vigor and race/work stamina in horses, breeding bucks, and heavily lactating cows",
      "Palatable caramel-flavored liquid easily accepted orally by calves, foals, goats, and dogs"
    ],
    "ingredients": [
      {
        "name": "Ferrous Gluconate & Chelated Iron",
        "quantity": "450 mg"
      },
      {
        "name": "Copper Glycinate & Cobalt Sulphate",
        "quantity": "60 mg / 30 mg"
      },
      {
        "name": "Folic Acid & Vitamin B12 (Cyanocobalamin)",
        "quantity": "15 mg / 250 mcg"
      },
      {
        "name": "Vitamin B-Complex & Liver Fraction Base",
        "quantity": "Fortified q.s."
      }
    ],
    "dosage": "Cow, Buffalo & Horse: 50 ml twice daily for 10 days | Calves, Sheep & Goat: 15–20 ml daily | Dogs: 5–10 ml daily.",
    "diseases": [
      "liver-dysfunction-toxin",
      "nutritional-deficiency-milk-drop",
      "parasitic-worm-infestation"
    ],
    "mrp": "₹230 – ₹1,920 (Pack-wise Price)",
    "storageInfo": "Store in a cool dark place. Keep bottle upright and sealed. Shelf Life: 24 Months."
  },
  {
    "id": "prod-29",
    "title": "ROP-CLEAR BOLUS (Ecbolic Placenta Expulsion & Uterine Care)",
    "slug": "rop-clear-bolus",
    "sku": "AMX-ROPC-29",
    "category": "Uterine & Fertility Boosters",
    "subCategory": "Retention of Placenta & Prolapse",
    "summary": "Safe Herbal Ecbolic Bolus Powered by Harmala, Lodhra, Kalonji, Ashoka & Chelated Minerals for Rapid Placenta Expulsion & Cleansing.",
    "description": "ROP-CLEAR BOLUS is a non-hormonal herbal uterine stimulant formulated specifically for Retention of Placenta (ROP), sluggish post-calving uterine contractions, and lochial cleansing. Gently stimulates rhythmic myometrial tone to detach retained membranes cleanly without painful manual traction or endometritis risk.",
    "targetAnimals": [
      "COW",
      "BUFFALO",
      "GOAT",
      "SHEEP"
    ],
    "isFeatured": false,
    "isBestSeller": false,
    "image": "/images/animex-rop-clear.jpg",
    "images": [
      "/images/animex-rop-clear.jpg",
      "/images/angles/rop-clear-bolus-side.jpg",
      "/images/angles/rop-clear-bolus-angle34.jpg",
      "/images/angles/rop-clear-bolus-top.jpg",
      "/images/angles/rop-clear-bolus-back.jpg"
    ],
    "videoUrl": "/videos/cattle-farm-herd.mp4",
    "variants": [
      "4 Bolus Strip",
      "20 Bolus Pack"
    ],
    "variantMrps": {
      "4 Bolus Strip": "₹150",
      "20 Bolus Pack": "₹690"
    },
    "benefits": [
      "Stimulates safe physiological uterine contractions to drop retained placenta within 6–12 hours",
      "Eliminates traumatic manual removal that damages delicate endometrial caruncles",
      "Flushes out foul-smelling lochial discharge and prevents secondary metritis or pyometra",
      "Promotes prompt uterine involution so cows return to fertile post-calving estrus on schedule",
      "Anti-inflammatory botanicals Kalonji & Ashoka soothe post-partum uterine tissue safely",
      "Scored golden-foil protected bolus easy to dose orally immediately after calving"
    ],
    "ingredients": [
      {
        "name": "Peganum harmala (Harmala) Seed Extract",
        "quantity": "450 mg"
      },
      {
        "name": "Symplocos racemosa (Lodhra) & Ashoka",
        "quantity": "350 mg"
      },
      {
        "name": "Nigella sativa (Kalonji) & Ulu",
        "quantity": "300 mg"
      },
      {
        "name": "Chelated Iron, Copper & Ergometrine-Free Base",
        "quantity": "Standardized"
      }
    ],
    "dosage": "Immediately post-calving / ROP cases: 2 Bolus twice daily for 2–4 days in Cow & Buffalo | Goats & Sheep: 1 Bolus twice daily.",
    "diseases": [
      "infertility-anestrus",
      "milk-fever-hypocalcemia"
    ],
    "mrp": "₹150 – ₹690 (Pack-wise Price)",
    "storageInfo": "Keep strips sealed in dry carton away from sunlight. Shelf Life: 24 Months."
  },
  {
    "id": "prod-30",
    "title": "PROLAPSE-CARE PLUS (Herbal Uterine Tone & Calcium Granules)",
    "slug": "prolapse-care-powder",
    "sku": "AMX-PRLP-30",
    "category": "Uterine & Fertility Boosters",
    "subCategory": "Retention of Placenta & Prolapse",
    "summary": "Specialized Astringent Herbs (Ashoka, Lodhra, Shatavari) + Ionic Calcium & Phosphorus Granules for Pre/Post-Calving Vaginal & Uterine Prolapse.",
    "description": "PROLAPSE-CARE PLUS combines muscular-toning astringent herbs Ashoka, Lodhra, and Shatavari with fast-absorbing Ionic Calcium, Phosphorus, and Vitamin D3. Relieves pelvic ligament laxity, straining, and pre-partum vaginal/cervical prolapse (phool-bahar / prolapse) safely during advanced pregnancy.",
    "targetAnimals": [
      "COW",
      "BUFFALO",
      "GOAT",
      "SHEEP"
    ],
    "isFeatured": false,
    "isBestSeller": false,
    "image": "/images/animex-prolapse-care.jpg",
    "images": [
      "/images/animex-prolapse-care.jpg",
      "/images/angles/prolapse-care-powder-side.jpg",
      "/images/angles/prolapse-care-powder-angle34.jpg",
      "/images/angles/prolapse-care-powder-top.jpg",
      "/images/angles/prolapse-care-powder-back.jpg"
    ],
    "videoUrl": "/videos/cattle-farm-herd.mp4",
    "variants": [
      "500 g Jar",
      "1 kg Jar"
    ],
    "variantMrps": {
      "500 g Jar": "₹310",
      "1 kg Jar": "₹580"
    },
    "benefits": [
      "Strengthens weak broad uterine & pelvic ligaments in heavily pregnant cows and buffaloes",
      "Reduces abdominal straining (tenesmus) and mucosal irritation in vaginal prolapse cases",
      "Balances late-gestation Calcium-Phosphorus ratio essential for smooth muscular sphincter tone",
      "Lodhra & Ashoka bio-astringents soothe inflamed reproductive mucosa without harsh chemicals",
      "Safe to feed daily throughout the final trimester without risking premature parturition",
      "Also improves post-reposition recovery cleanly after veterinary prolapse suturing"
    ],
    "ingredients": [
      {
        "name": "Saraca indica (Ashoka) Bark Extract",
        "quantity": "3,000 mg"
      },
      {
        "name": "Symplocos racemosa (Lodhra) & Shatavari",
        "quantity": "2,500 mg"
      },
      {
        "name": "Ionic Calcium & Available Phosphorus",
        "quantity": "Balanced Matrix"
      },
      {
        "name": "Vitamin D3, Vit. E & Soothing Probiotic Herbs",
        "quantity": "Standardized"
      }
    ],
    "dosage": "Pregnant Cow & Buffalo: 50 g daily mixed in feed or jaggery for 10–20 days | Acute Prolapse support: 50 g twice daily | Goat & Sheep: 15–20 g daily.",
    "diseases": [
      "infertility-anestrus",
      "milk-fever-hypocalcemia",
      "bone-weakness-deficiency"
    ],
    "mrp": "₹310 – ₹580 (Pack-wise Price)",
    "storageInfo": "Seal jar tightly after use. Store in a cool, dry place. Shelf Life: 24 Months."
  },
  {
    "id": "prod-31",
    "title": "ANIMEX BYPASS FAT-PRO (Rumen-Protected Energy & Milk Fat Booster)",
    "slug": "animex-bypass-fat",
    "sku": "AMX-BYPF-31",
    "category": "Mineral Mixtures",
    "subCategory": "Bypass Fat & Energy Granules",
    "summary": "99% Rumen-Protected Calcium Salts of Palm Fatty Acids + Bypass Protein, Niacin & Live Yeast for Peak Lactation & Higher Milk Fat.",
    "description": "ANIMEX BYPASS FAT-PRO is an energy-dense rumen-protected bypass fat and amino-acid supplement engineered for high-yielding crossbred cows and Murrah buffaloes producing 15–40+ litres/day. Bypasses rumen fermentation cleanly to absorb directly in the small intestine, fueling maximum milk yield, fat %, and early post-calving body condition.",
    "targetAnimals": [
      "COW",
      "BUFFALO",
      "GOAT"
    ],
    "isFeatured": true,
    "isBestSeller": false,
    "image": "/images/animex-bypass-fat.jpg",
    "images": [
      "/images/animex-bypass-fat.jpg",
      "/images/angles/animex-bypass-fat-side.jpg",
      "/images/angles/animex-bypass-fat-angle34.jpg",
      "/images/angles/animex-bypass-fat-top.jpg",
      "/images/angles/animex-bypass-fat-back.jpg"
    ],
    "videoUrl": "/videos/dairy-cow-nutrition.mp4",
    "variants": [
      "1 kg Pack",
      "5 kg Bucket",
      "25 kg Bag"
    ],
    "variantMrps": {
      "1 kg Pack": "₹290",
      "5 kg Bucket": "₹1,320",
      "25 kg Bag": "₹5,950"
    },
    "benefits": [
      "Delivers concentrated metabolizable energy without lowering rumen pH or depressing fiber digestion",
      "Boosts daily milk fat percentage cleanly by 0.4–0.8% and elevates peak daily milk litres",
      "Eliminates Negative Energy Balance (NEB) and prevents rapid body weight loss post-calving",
      "Improves progesterone synthesis and follicular strength for higher first-service conception",
      "Free-flowing non-sticky granular prills resist caking even in hot 45°C summer dairy sheds",
      "Includes live yeast culture and Niacin for synchronized intestinal energy & hepatic utilization"
    ],
    "ingredients": [
      {
        "name": "Rumen-Protected Bypass Fat (Ca-LCFA)",
        "quantity": "99% Pure Granular"
      },
      {
        "name": "Bypass Protein & Limiting Amino Acids",
        "quantity": "10.0%"
      },
      {
        "name": "Niacinamide (Vitamin B3)",
        "quantity": "2,000 mg / kg"
      },
      {
        "name": "Live Saccharomyces cerevisiae Yeast",
        "quantity": "Active Base"
      }
    ],
    "dosage": "Dairy Cows & Buffaloes (10–20L yield): 100 g daily | High Yielders (20L+): 150–200 g daily top-dressed on feed | Lactating Goats: 20 g daily.",
    "diseases": [
      "nutritional-deficiency-milk-drop",
      "infertility-anestrus",
      "milk-fever-hypocalcemia"
    ],
    "mrp": "₹290 – ₹5,950 (Pack-wise Price)",
    "storageInfo": "Keep bucket/bag sealed in a cool dry shed below 30°C. Shelf Life: 24 Months."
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
    coverImage: '/images/animals/cow-dairy-herd.jpg',
    category: 'Udder Health & Immunity',
    date: '2026-08-07'
  },
  {
    id: 'blog-5',
    title: 'Managing Summer Heat Stress & Milk Yield Drop in Cattle & Buffaloes',
    slug: 'managing-summer-heat-stress-cattle',
    excerpt: 'High ambient temperature and humidity reduce feed intake and drop milk fat SNF. Discover electrolyte balance, yeast culture, and shade management.',
    content: 'Thermal heat stress impairs dry matter intake (DMI) and rumination activity in HF cows and Murrah buffaloes. Supplementing electrolyte salts, bio-buffers, bypass fat, and chelated trace minerals ensures steady milk yield even during 40°C+ summer months.',
    coverImage: '/images/animals/buffalo-pasture.jpg',
    category: 'Heat Stress & Summer Care',
    date: '2026-08-09'
  },
  {
    id: 'blog-6',
    title: 'Protecting Liver Vitality & Recovery During Deworming with ANIMEX LIV',
    slug: 'protecting-liver-vitality-animex-liv',
    excerpt: 'Mycotoxins, liver flukes, and strong antibiotic courses stress livestock hepatic metabolism. Learn how Silymarin & Bhumi Amla restore appetite and yield.',
    content: 'Liver dysfunction slows protein synthesis, reduces feed conversion, and triggers unexplained milk decline. Co-administering ANIMEX LIV with Silymarin, Phyllanthus niruri, Kalmegh, and Choline regenerates hepatocytes and improves digestion after deworming and illness.',
    coverImage: '/images/animex-liv.jpg',
    category: 'Liver & Metabolism',
    date: '2026-08-12'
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
