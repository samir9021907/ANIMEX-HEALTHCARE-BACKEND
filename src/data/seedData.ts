export interface SeedProduct {
  id: string;
  title: string;
  slug: string;
  sku: string;
  category: string;
  summary: string;
  description: string;
  targetAnimals: string[];
  isFeatured: boolean;
  isBestSeller: boolean;
  image: string;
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
  { id: 'cat-1', name: 'Calcium Supplements', slug: 'calcium-supplements', icon: 'Droplet' },
  { id: 'cat-2', name: 'Rumen & Gut Health', slug: 'rumen-gut-health', icon: 'ShieldCheck' },
  { id: 'cat-3', name: 'Liver Tonics', slug: 'liver-tonics', icon: 'Activity' },
  { id: 'cat-4', name: 'Mineral Mixtures', slug: 'mineral-mixtures', icon: 'Sparkles' },
  { id: 'cat-5', name: 'Uterine & Fertility Boosters', slug: 'uterine-fertility', icon: 'Heart' },
  { id: 'cat-6', name: 'Poultry Supplements', slug: 'poultry-supplements', icon: 'Feather' },
  { id: 'cat-7', name: 'Goat & Sheep Nutrition', slug: 'goat-sheep-nutrition', icon: 'Wheat' },
  { id: 'cat-8', name: 'Herbal Veterinary Products', slug: 'herbal-products', icon: 'Leaf' }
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
    id: 'prod-1',
    title: 'CALCIMEX-GOLD (Liquid Calcium)',
    slug: 'calcimex-gold-liquid-calcium',
    sku: 'AMX-CAL-GOLD-01',
    category: 'Calcium Supplements',
    summary: 'Liquid Feed Supplement of Calcium, Phosphorus, Vit. A, B12, D3, E, Minerals & Herbs Extract for Stronger Animals & Higher Productivity.',
    description: 'CALCIMEX-GOLD is a premium liquid calcium formulation fortified with high bio-available phosphorus, essential vitamins, organic minerals, and standardized herbal galactagogue extracts. Engineered to optimize milk production in dairy cattle, support healthy lactation cycles, strengthen bones, and accelerate recovery after calving.',
    targetAnimals: ['COW', 'BUFFALO', 'GOAT', 'SHEEP', 'POULTRY'],
    isFeatured: true,
    isBestSeller: true,
    image: '/images/calcimex-gold.jpg',
    variants: ['1 Litre Bottle', '2 Litre Can', '5 Litre Can', '10 Litre Can'],
    benefits: [
      'Optimizes milk production in dairy cattle & buffaloes',
      'Supports healthy lactation cycle & improves FAT / SNF',
      'Improves calcium & phosphorus utilization efficiency',
      'Strengthens bones, teeth, hooves & joints',
      'Helps reduce mineral deficiency symptoms & pica',
      'Enhances immunity and overall vitality',
      'Promotes faster post-calving recovery',
      'Improves feed conversion efficiency & productivity'
    ],
    ingredients: [
      { name: 'Calcium (Bio-available)', quantity: '35,000 mg' },
      { name: 'Phosphorus', quantity: '17,500 mg' },
      { name: 'Vitamin D3', quantity: '150,000 IU' },
      { name: 'Vitamin B12', quantity: '2,000 mcg' },
      { name: 'Vitamin A', quantity: '45,000 IU' },
      { name: 'Vitamin E', quantity: '250 mg' },
      { name: 'Shatavari & Herbal Extracts', quantity: '5,000 mg' }
    ],
    dosage: 'Cow & Buffalo: 50 to 100 ml daily | Sheep & Goat: 10 to 20 ml daily | Calves: 40 ml daily | Poultry per 100 birds: 50-100 ml daily.',
    diseases: ['milk-fever-hypocalcemia', 'bone-weakness-deficiency'],
    mrp: '₹195 – ₹1,450 (Pack-wise MRP)',
    storageInfo: 'Store in a cool, dry place away from direct sunlight. Shake well before use. Shelf Life: 24 Months.'
  },
  {
    id: 'prod-2',
    title: 'CALCIMEX GEL ADVANCE (Triple Power Oral Calcium Gel)',
    slug: 'calcimex-gel-advance',
    sku: 'AMX-CAL-GEL-02',
    category: 'Calcium Supplements',
    summary: 'Triple Power Oral Calcium Gel With Vitamins, Minerals, PG, Bypass Fat & Herbal Extract (Ashwagandha, Satavari & Vidarikhand).',
    description: 'CALCIMEX GEL ADVANCE provides instant high-potency oral calcium therapy designed to prevent and treat post-partum Milk Fever (Hypocalcemia). Packed with 43.5g Ionic Calcium, Tri Calcium Phosphate, Propylene Glycol, Bypass FAT, Vitamin D3 (160,000 IU), Niacinamide, and energizing herbs.',
    targetAnimals: ['COW', 'BUFFALO'],
    isFeatured: true,
    isBestSeller: true,
    image: '/images/calcimex-gel.jpg',
    variants: ['300 ml Single Dose Tube'],
    benefits: [
      'Prevents Milk Fever & Post-partum Hypocalcemia',
      'Fulfills instant high calcium requirement immediately post-calving',
      'Provides balanced instant energy (Propylene Glycol + Bypass FAT)',
      'Improves liver metabolism & prevents ketosis',
      'Boosts immunity & overall animal stamina',
      'Enriched with Ashwagandha, Satavari & Vidarikhand extracts'
    ],
    ingredients: [
      { name: 'Ionic Calcium', quantity: '43.5 gm' },
      { name: 'Tri Calcium Phosphate', quantity: '10,000 mg' },
      { name: 'Vitamin D3', quantity: '160,000 IU' },
      { name: 'Niacinamide', quantity: '3,000 mg' },
      { name: 'Biotin', quantity: '10,000 mcg' },
      { name: 'Vitamin B12', quantity: '2,400 mcg' },
      { name: 'Magnesium', quantity: '3,200 mg' },
      { name: 'Zinc', quantity: '1,600 mg' },
      { name: 'Calcium Lactate', quantity: '5,000 mg' },
      { name: 'Propylene Glycol', quantity: '15 gm' },
      { name: 'Vitamin E', quantity: '500 mg' },
      { name: 'Selenium', quantity: '2.5 mg' },
      { name: 'Bypass FAT', quantity: '20 gm' }
    ],
    dosage: 'To Prevent Milk Fever: Administer 1 tube (300ml) 6-12 hours prior to calving & another tube 6-12 hours after calving. Repeat after 24 hours. For High Milk Yield: 1 tube daily for 5-10 days.',
    diseases: ['milk-fever-hypocalcemia'],
    mrp: '₹280 / 300 ml Tube',
    storageInfo: 'Store below 30°C in a cool, dry place. Do not freeze. Shelf Life: 24 Months.'
  },
  {
    id: 'prod-3',
    title: 'RUMEN MEX (For Rumen & Gut Health)',
    slug: 'rumen-mex-gut-health',
    sku: 'AMX-RUM-MEX-03',
    category: 'Rumen & Gut Health',
    summary: 'Natural Herbal Rumenotoric with Bio-Active Minerals, Lactobacillus & Carminative Extracts for Optimal Digestion.',
    description: 'RUMEN MEX is an effective natural herbal liquid formulation enriched with digestive minerals, active Lactobacillus strains, and standardized plant extracts. Designed to relieve tympany/bloating, indigestion, gas accumulation, and sluggish rumen motility while boosting daily milk yield and beneficial gut microflora.',
    targetAnimals: ['COW', 'BUFFALO', 'GOAT', 'SHEEP', 'HORSE'],
    isFeatured: true,
    isBestSeller: true,
    image: '/images/rumen-mex.jpg',
    variants: ['300 ml Bottle', '1 Litre Bottle'],
    benefits: [
      'Stimulates healthy rumen motility, cud chewing & daily feed intake',
      'Provides rapid relief from tympany (bloating), gas & digestive upset',
      'Supports growth of beneficial Lactobacillus & gut probiotic flora',
      'Helps improve milk yield and feed conversion efficiency',
      'Strengthens digestive resilience and natural immunity',
      '100% herbal bio-buffer formulation — gentle and non-irritating'
    ],
    ingredients: [
      { name: 'Lactobacillus Spores', quantity: '10 Billion CFU' },
      { name: 'Digestive Mineral Complex', quantity: '5,000 mg' },
      { name: 'Ginger Extract', quantity: '1,200 mg' },
      { name: 'Ajwain & Herbal Extract', quantity: '2,500 mg' }
    ],
    dosage: 'Large Animals (Cattle, Buffalo, Horse): 300 ml daily for 3-5 days | Small Animals (Goat, Sheep, Calf): 150 ml daily for 4-6 days.',
    diseases: ['poor-digestion-bloating'],
    mrp: '₹210 – ₹590 (Pack-wise MRP)',
    storageInfo: 'Store in a cool, dry place protected from heat and sunlight. Shelf Life: 24 Months.'
  },
  {
    id: 'prod-4',
    title: 'ANIMEX LIV (Herbal Liver Tonic)',
    slug: 'animex-liv-herbal-liver-tonic',
    sku: 'AMX-LIV-04',
    category: 'Liver Tonics',
    summary: 'Herbal Based Natural & Safe Powerful Liver Tonic for Better Liver Health & Overall Productivity (Choline | Liver Extract | Herbs Extracts).',
    description: 'ANIMEX LIV is a high-potency hepato-protective herbal tonic formulated with Choline Chloride, Liver Extract, and active herbal bio-flavonoids. Protects liver cells against feed toxins, improves digestion, boosts appetite, and increases daily milk output.',
    targetAnimals: ['COW', 'BUFFALO', 'GOAT', 'SHEEP', 'POULTRY', 'PET'],
    isFeatured: true,
    isBestSeller: true,
    image: '/images/animex-liv.jpg',
    variants: ['500 ml', '1 Litre Bottle', '5 Litre Can'],
    benefits: [
      'Protects hepatic cells against mycotoxins, aflatoxins & chemical stress',
      'Supports natural liver detoxification and bile secretion',
      'Improves appetite, dry matter intake & nutrient assimilation',
      'Promotes higher daily milk output and healthy fat levels',
      'Supports faster recovery, vitality & weight gain in livestock & poultry'
    ],
    ingredients: [
      { name: 'Choline Chloride', quantity: '1,500 mg' },
      { name: 'Purified Liver Extract', quantity: '250 mg' },
      { name: 'Silymarin (Milk Thistle)', quantity: '300 mg' },
      { name: 'Inositol', quantity: '40 mg' },
      { name: 'Vitamin B12', quantity: '25 mcg' }
    ],
    dosage: 'Cattle & Buffalo: 50-100ml daily | Sheep & Goat: 15-20ml daily | Poultry: 10-20ml per 100 birds in drinking water.',
    diseases: ['liver-dysfunction-toxin', 'poor-digestion-bloating'],
    mrp: '₹145 – ₹1,050 (Pack-wise MRP)',
    storageInfo: 'Store in a cool, dark place. Keep bottle tightly closed. Shelf Life: 24 Months.'
  },
  {
    id: 'prod-5',
    title: 'UTRIMEX (Uterine Cleanser & Restorative)',
    slug: 'utrimex-uterine-cleanser',
    sku: 'AMX-UTRI-05',
    category: 'Uterine & Fertility Boosters',
    summary: 'Comprehensive Post-Calving Herbal Uterine Cleanser & Reproductive Tonic for Cows & Buffaloes.',
    description: 'UTRIMEX is a highly potent herbal uterine cleanser and tonic formulated to clean the uterus post-calving, remove placenta/pus/debris, prevent uterine bacterial infections, contract uterine walls, and bring cows & buffaloes into timely heat cycles for higher milk productivity.',
    targetAnimals: ['COW', 'BUFFALO'],
    isFeatured: true,
    isBestSeller: true,
    image: '/images/utrimex.jpg',
    variants: ['500 ml. Bottle'],
    benefits: [
      'Supports natural cleansing and expulsion of lochial discharge post-calving',
      'Helps maintain uterine hygiene and protects against postpartum infections',
      'Aids timely expulsion of retained placenta (ROP) comfortably',
      'Promotes uterine involution for timely estrus cycles & higher conception rates',
      '100% herbal non-hormonal formula — safe for lactating dairy animals'
    ],
    ingredients: [
      { name: 'Aloes Extract', quantity: '1,500 mg' },
      { name: 'Gloriosa Superba Extract', quantity: '500 mg' },
      { name: 'Vasaka Extract', quantity: '1,000 mg' },
      { name: 'Harmal Extract', quantity: '750 mg' }
    ],
    dosage: '100-200ml daily post-calving for 3-5 days or as advised by veterinary consultant.',
    diseases: ['milk-fever-hypocalcemia'],
    mrp: '₹220 / 500 ml Bottle',
    storageInfo: 'Store in a cool, dry place away from direct sunlight. Shelf Life: 24 Months.'
  },
  {
    id: 'prod-6',
    title: 'MILKYMEX-DS™ (Chelated Mineral Mixture Powder)',
    slug: 'milkymex-ds-mineral-mixture',
    sku: 'AMX-MLK-DS-06',
    category: 'Mineral Mixtures',
    summary: 'Balanced Livestock Nutrition for Higher Milk Yield & Profitability — Premium Chelated Minerals, Vitamins & Probiotics.',
    description: 'MILKYMEX-DS™ is a high-grade premium chelated mineral mixture powder enriched with essential minerals, vitamins, and probiotics. Specially formulated for cows, buffaloes, goats, sheep, and poultry to increase milk yield, fat percentage, bone strength, fertility, and immunity.',
    targetAnimals: ['COW', 'BUFFALO', 'GOAT', 'SHEEP', 'POULTRY'],
    isFeatured: true,
    isBestSeller: true,
    image: '/images/milkymex-ds.jpg',
    variants: ['1 kg Pack', '5 kg Bucket', '10 kg Bucket', '25 kg Pack / Bucket'],
    benefits: [
      'Enhances daily milk yield along with fat and SNF percentage',
      'Builds stronger bones, hooves & skeletal frame with balanced Calcium & Vitamin D3',
      'Boosts disease resistance and udder immunity with chelated trace minerals',
      'Supports healthy calf growth and peak genetic productivity',
      'Improves fertility, estrus cycle regularity & conception rate',
      'Improves gut digestion and mineral bioavailability via live probiotics'
    ],
    ingredients: [
      { name: 'Chelated Minerals (Cu, Zn, Mn, Fe, Co, I)', quantity: 'Organic Bio-available' },
      { name: 'Calcium & Phosphorus', quantity: 'Balanced Ratio' },
      { name: 'Vitamin A, D3, E & Biotin', quantity: 'High Potency' },
      { name: 'Probiotics & Prebiotics', quantity: 'Gut Active Strains' },
      { name: 'Shatavari & Herbal Extracts', quantity: 'Pure Extract' }
    ],
    dosage: 'Cattle & Buffalo: 50g daily | Calf, Sheep & Goat: 15-20g daily | Poultry: 1kg per 100kg feed mixture.',
    diseases: ['milk-fever-hypocalcemia', 'bone-weakness-deficiency', 'poor-digestion-bloating'],
    mrp: '₹230 – ₹4,200 (Pack-wise MRP)',
    storageInfo: 'Keep container tightly sealed in a cool, dry place away from moisture. Shelf Life: 24 Months.'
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
