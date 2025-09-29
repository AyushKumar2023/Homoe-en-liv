export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  images?: string[];
  category: string;
  subcategory?: string;
  brand: string;
  form: string;
  rating: number;
  reviews: number;
  description: string;
  ingredients: string[];
  usage: string;
  inStock: boolean;
  isNew?: boolean;
  isBestSeller?: boolean;
  isFeatured?: boolean;
  isOnSale?: boolean;
  salePercentage?: number;
  potency?: string;
  size?: string;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  addresses: Address[];
}

export interface Address {
  id: string;
  name: string;
  phone: string;
  street: string;
  city: string;
  state: string;
  pincode: string;
  isDefault: boolean;
}

export interface Disease {
  id: string;
  name: string;
  description: string;
  symptoms: string[];
  commonRemedies: string[];
  image: string;
  category: string;
}

export interface Category {
  id: string;
  name: string;
  description: string;
  image: string;
  slug: string;
  subcategories?: string[];
}

export interface Advertisement {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  link: string;
  type: 'seasonal' | 'product' | 'offer';
  season?: string;
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  image: string;
  author: string;
  date: string;
  category: string;
  readTime: string;
  tags: string[];
}

export interface TeamMember {
  id: string;
  name: string;
  designation: string;
  image: string;
  bio: string;
  specialization: string[];
  experience: string;
  education: string[];
  achievements: string[];
}

export interface Clinic {
  id: string;
  name: string;
  address: string;
  phone: string;
  email: string;
  hours: string;
  services: string[];
  doctors: string[];
  image: string;
}

export interface Testimonial {
  id: string;
  name: string;
  image: string;
  rating: number;
  feedback: string;
  condition: string;
  location: string;
}

export interface Service {
  id: string;
  name: string;
  description: string;
  shortDescription: string;
  price: number;
  duration: string;
  image: string;
  features: string[];
  faqs: { question: string; answer: string; }[];
  category: string;
}

export interface KnowledgeHubCategory {
  id: string;
  name: string;
  description: string;
  image: string;
  slug: string;
  postCount: number;
}

export interface ExpandedBlogPost extends BlogPost {
  categoryId: string;
}

// Main Categories for Homeopathy
export const categories: Category[] = [
  {
    id: 'respiratory-diseases',
    name: 'Respiratory Diseases',
    description: 'Natural remedies for breathing and lung-related conditions',
    image: 'https://images.pexels.com/photos/4386467/pexels-photo-4386467.jpeg',
    slug: 'respiratory-diseases',
    subcategories: ['Asthma', 'Bronchitis', 'Cough', 'Cold & Flu']
  },
  {
    id: 'digestive-disorders',
    name: 'Digestive Disorders',
    description: 'Homeopathic solutions for stomach and digestive issues',
    image: 'https://images.pexels.com/photos/5938567/pexels-photo-5938567.jpeg',
    slug: 'digestive-disorders',
    subcategories: ['Acidity', 'Constipation', 'Diarrhea', 'IBS']
  },
  {
    id: 'skin-hair-care',
    name: 'Skin & Hair Care',
    description: 'Natural treatments for skin and hair problems',
    image: 'https://images.pexels.com/photos/4041392/pexels-photo-4041392.jpeg',
    slug: 'skin-hair-care',
    subcategories: ['Eczema', 'Psoriasis', 'Acne', 'Hair Loss']
  },
  {
    id: 'womens-health',
    name: "Women's Health",
    description: 'Specialized care for women\'s health concerns',
    image: 'https://images.pexels.com/photos/3985163/pexels-photo-3985163.jpeg',
    slug: 'womens-health',
    subcategories: ['Menstrual Disorders', 'PCOS', 'Menopause', 'Pregnancy Care']
  },
  {
    id: 'mens-health',
    name: "Men's Health",
    description: 'Natural solutions for men\'s health issues',
    image: 'https://images.pexels.com/photos/3785079/pexels-photo-3785079.jpeg',
    slug: 'mens-health',
    subcategories: ['Prostate Issues', 'Hair Loss', 'Stress', 'Vitality']
  },
  {
    id: 'childrens-health',
    name: "Children's Health",
    description: 'Safe and gentle remedies for children',
    image: 'https://images.pexels.com/photos/3985163/pexels-photo-3985163.jpeg',
    slug: 'childrens-health',
    subcategories: ['Teething', 'Colic', 'Growth Issues', 'Behavioral Problems']
  },
  {
    id: 'mental-wellness',
    name: 'Mental Wellness',
    description: 'Natural support for mental and emotional health',
    image: 'https://images.pexels.com/photos/3763188/pexels-photo-3763188.jpeg',
    slug: 'mental-wellness',
    subcategories: ['Anxiety', 'Depression', 'Stress', 'Sleep Disorders']
  },
  {
    id: 'chronic-diseases',
    name: 'Chronic Diseases',
    description: 'Long-term management of chronic conditions',
    image: 'https://images.pexels.com/photos/4173251/pexels-photo-4173251.jpeg',
    slug: 'chronic-diseases',
    subcategories: ['Diabetes', 'Hypertension', 'Arthritis', 'Thyroid']
  }
];

// 20+ Diseases with detailed information
export const diseases: Disease[] = [
  {
    id: 'asthma',
    name: 'Asthma',
    description: 'Chronic respiratory condition causing breathing difficulties',
    symptoms: ['Wheezing', 'Shortness of breath', 'Chest tightness', 'Coughing'],
    commonRemedies: ['Arsenicum Album', 'Natrum Sulph', 'Ipecac'],
    image: 'https://images.pexels.com/photos/4386467/pexels-photo-4386467.jpeg',
    category: 'respiratory-diseases'
  },
  {
    id: 'diabetes',
    name: 'Diabetes',
    description: 'Metabolic disorder characterized by high blood sugar levels',
    symptoms: ['Excessive thirst', 'Frequent urination', 'Fatigue', 'Blurred vision'],
    commonRemedies: ['Uranium Nitricum', 'Syzygium', 'Phosphoric Acid'],
    image: 'https://images.pexels.com/photos/4386467/pexels-photo-4386467.jpeg',
    category: 'chronic-diseases'
  },
  {
    id: 'hypertension',
    name: 'Hypertension',
    description: 'High blood pressure affecting cardiovascular health',
    symptoms: ['Headaches', 'Dizziness', 'Chest pain', 'Shortness of breath'],
    commonRemedies: ['Rauwolfia', 'Crataegus', 'Baryta Carb'],
    image: 'https://images.pexels.com/photos/4386467/pexels-photo-4386467.jpeg',
    category: 'chronic-diseases'
  },
  {
    id: 'arthritis',
    name: 'Arthritis',
    description: 'Joint inflammation causing pain and stiffness',
    symptoms: ['Joint pain', 'Stiffness', 'Swelling', 'Reduced mobility'],
    commonRemedies: ['Rhus Tox', 'Bryonia', 'Calcarea Carb'],
    image: 'https://images.pexels.com/photos/4386467/pexels-photo-4386467.jpeg',
    category: 'chronic-diseases'
  },
  {
    id: 'eczema',
    name: 'Eczema',
    description: 'Inflammatory skin condition causing itchy, red patches',
    symptoms: ['Itchy skin', 'Red patches', 'Dry skin', 'Scaling'],
    commonRemedies: ['Graphites', 'Sulphur', 'Petroleum'],
    image: 'https://images.pexels.com/photos/4041392/pexels-photo-4041392.jpeg',
    category: 'skin-hair-care'
  },
  {
    id: 'psoriasis',
    name: 'Psoriasis',
    description: 'Autoimmune skin condition with scaly patches',
    symptoms: ['Scaly patches', 'Itching', 'Burning sensation', 'Thick nails'],
    commonRemedies: ['Arsenicum Album', 'Kali Ars', 'Thyroidinum'],
    image: 'https://images.pexels.com/photos/4041392/pexels-photo-4041392.jpeg',
    category: 'skin-hair-care'
  },
  {
    id: 'acne',
    name: 'Acne',
    description: 'Common skin condition affecting hair follicles',
    symptoms: ['Pimples', 'Blackheads', 'Whiteheads', 'Scarring'],
    commonRemedies: ['Hepar Sulph', 'Silica', 'Kali Brom'],
    image: 'https://images.pexels.com/photos/4041392/pexels-photo-4041392.jpeg',
    category: 'skin-hair-care'
  },
  {
    id: 'hair-loss',
    name: 'Hair Loss',
    description: 'Gradual or sudden loss of hair from scalp',
    symptoms: ['Thinning hair', 'Bald patches', 'Excessive shedding', 'Weak hair'],
    commonRemedies: ['Lycopodium', 'Phosphorus', 'Selenium'],
    image: 'https://images.pexels.com/photos/4041392/pexels-photo-4041392.jpeg',
    category: 'skin-hair-care'
  },
  {
    id: 'anxiety',
    name: 'Anxiety',
    description: 'Mental health condition causing excessive worry',
    symptoms: ['Restlessness', 'Rapid heartbeat', 'Sweating', 'Difficulty concentrating'],
    commonRemedies: ['Aconitum', 'Argentum Nit', 'Gelsemium'],
    image: 'https://images.pexels.com/photos/3763188/pexels-photo-3763188.jpeg',
    category: 'mental-wellness'
  },
  {
    id: 'depression',
    name: 'Depression',
    description: 'Mood disorder causing persistent sadness',
    symptoms: ['Persistent sadness', 'Loss of interest', 'Fatigue', 'Sleep changes'],
    commonRemedies: ['Ignatia', 'Natrum Mur', 'Aurum Met'],
    image: 'https://images.pexels.com/photos/3763188/pexels-photo-3763188.jpeg',
    category: 'mental-wellness'
  },
  {
    id: 'insomnia',
    name: 'Insomnia',
    description: 'Sleep disorder affecting ability to fall or stay asleep',
    symptoms: ['Difficulty falling asleep', 'Frequent waking', 'Early morning awakening', 'Daytime fatigue'],
    commonRemedies: ['Coffea', 'Nux Vomica', 'Passiflora'],
    image: 'https://images.pexels.com/photos/3763188/pexels-photo-3763188.jpeg',
    category: 'mental-wellness'
  },
  {
    id: 'migraine',
    name: 'Migraine',
    description: 'Severe headaches often with nausea and light sensitivity',
    symptoms: ['Severe headache', 'Nausea', 'Light sensitivity', 'Visual disturbances'],
    commonRemedies: ['Belladonna', 'Iris Vers', 'Spigelia'],
    image: 'https://images.pexels.com/photos/4386467/pexels-photo-4386467.jpeg',
    category: 'chronic-diseases'
  },
  {
    id: 'ibs',
    name: 'Irritable Bowel Syndrome',
    description: 'Digestive disorder affecting the large intestine',
    symptoms: ['Abdominal pain', 'Bloating', 'Gas', 'Diarrhea or constipation'],
    commonRemedies: ['Colocynth', 'Nux Vomica', 'Lycopodium'],
    image: 'https://images.pexels.com/photos/5938567/pexels-photo-5938567.jpeg',
    category: 'digestive-disorders'
  },
  {
    id: 'acid-reflux',
    name: 'Acid Reflux',
    description: 'Stomach acid flowing back into the esophagus',
    symptoms: ['Heartburn', 'Regurgitation', 'Chest pain', 'Difficulty swallowing'],
    commonRemedies: ['Robinia', 'Natrum Phos', 'Carbo Veg'],
    image: 'https://images.pexels.com/photos/5938567/pexels-photo-5938567.jpeg',
    category: 'digestive-disorders'
  },
  {
    id: 'constipation',
    name: 'Constipation',
    description: 'Difficulty in bowel movements or infrequent stools',
    symptoms: ['Hard stools', 'Straining', 'Incomplete evacuation', 'Abdominal discomfort'],
    commonRemedies: ['Nux Vomica', 'Bryonia', 'Alumina'],
    image: 'https://images.pexels.com/photos/5938567/pexels-photo-5938567.jpeg',
    category: 'digestive-disorders'
  },
  {
    id: 'pcos',
    name: 'PCOS',
    description: 'Polycystic Ovary Syndrome affecting women\'s hormones',
    symptoms: ['Irregular periods', 'Weight gain', 'Acne', 'Hair growth'],
    commonRemedies: ['Sepia', 'Pulsatilla', 'Calcarea Carb'],
    image: 'https://images.pexels.com/photos/3985163/pexels-photo-3985163.jpeg',
    category: 'womens-health'
  },
  {
    id: 'menopause',
    name: 'Menopause',
    description: 'Natural decline in reproductive hormones in women',
    symptoms: ['Hot flashes', 'Night sweats', 'Mood changes', 'Sleep problems'],
    commonRemedies: ['Lachesis', 'Sepia', 'Sanguinaria'],
    image: 'https://images.pexels.com/photos/3985163/pexels-photo-3985163.jpeg',
    category: 'womens-health'
  },
  {
    id: 'thyroid',
    name: 'Thyroid Disorders',
    description: 'Conditions affecting thyroid gland function',
    symptoms: ['Weight changes', 'Fatigue', 'Hair loss', 'Temperature sensitivity'],
    commonRemedies: ['Thyroidinum', 'Iodum', 'Calcarea Carb'],
    image: 'https://images.pexels.com/photos/4173251/pexels-photo-4173251.jpeg',
    category: 'chronic-diseases'
  },
  {
    id: 'bronchitis',
    name: 'Bronchitis',
    description: 'Inflammation of the bronchial tubes',
    symptoms: ['Persistent cough', 'Mucus production', 'Chest discomfort', 'Fatigue'],
    commonRemedies: ['Antimonium Tart', 'Bryonia', 'Phosphorus'],
    image: 'https://images.pexels.com/photos/4386467/pexels-photo-4386467.jpeg',
    category: 'respiratory-diseases'
  },
  {
    id: 'sinusitis',
    name: 'Sinusitis',
    description: 'Inflammation of the sinuses causing congestion',
    symptoms: ['Nasal congestion', 'Facial pain', 'Headache', 'Thick nasal discharge'],
    commonRemedies: ['Kali Bich', 'Pulsatilla', 'Mercurius'],
    image: 'https://images.pexels.com/photos/4386467/pexels-photo-4386467.jpeg',
    category: 'respiratory-diseases'
  },
  {
    id: 'allergies',
    name: 'Allergies',
    description: 'Immune system reactions to allergens',
    symptoms: ['Sneezing', 'Runny nose', 'Itchy eyes', 'Skin rashes'],
    commonRemedies: ['Allium Cepa', 'Euphrasia', 'Natrum Mur'],
    image: 'https://images.pexels.com/photos/4386467/pexels-photo-4386467.jpeg',
    category: 'respiratory-diseases'
  },
  {
    id: 'kidney-stones',
    name: 'Kidney Stones',
    description: 'Hard deposits formed in the kidneys',
    symptoms: ['Severe pain', 'Blood in urine', 'Nausea', 'Frequent urination'],
    commonRemedies: ['Berberis Vul', 'Lycopodium', 'Cantharis'],
    image: 'https://images.pexels.com/photos/4173251/pexels-photo-4173251.jpeg',
    category: 'chronic-diseases'
  },
  {
    id: 'varicose-veins',
    name: 'Varicose Veins',
    description: 'Enlarged, twisted veins usually in legs',
    symptoms: ['Visible enlarged veins', 'Leg pain', 'Swelling', 'Heaviness'],
    commonRemedies: ['Hamamelis', 'Pulsatilla', 'Carbo Veg'],
    image: 'https://images.pexels.com/photos/4173251/pexels-photo-4173251.jpeg',
    category: 'chronic-diseases'
  }
];

// Seasonal Advertisements
export const advertisements: Advertisement[] = [
  {
    id: 'winter-immunity',
    title: 'Winter Immunity Boost',
    subtitle: 'Stay Protected This Season',
    description: 'Strengthen your immune system with our winter wellness collection',
    image: 'https://images.pexels.com/photos/4386467/pexels-photo-4386467.jpeg',
    link: '/products?category=immunity',
    type: 'seasonal',
    season: 'winter'
  },
  {
    id: 'summer-skin-care',
    title: 'Summer Skin Protection',
    subtitle: 'Natural Sun Care Solutions',
    description: 'Protect and nourish your skin with natural homeopathic remedies',
    image: 'https://images.pexels.com/photos/4041392/pexels-photo-4041392.jpeg',
    link: '/products?category=skin-hair-care',
    type: 'seasonal',
    season: 'summer'
  },
  {
    id: 'monsoon-health',
    title: 'Monsoon Health Care',
    subtitle: 'Stay Healthy in Rainy Season',
    description: 'Prevent monsoon-related illnesses with our specialized remedies',
    image: 'https://images.pexels.com/photos/5938567/pexels-photo-5938567.jpeg',
    link: '/products?category=digestive-disorders',
    type: 'seasonal',
    season: 'monsoon'
  },
  {
    id: 'spring-detox',
    title: 'Spring Detox Program',
    subtitle: 'Cleanse & Rejuvenate',
    description: 'Start fresh this spring with our natural detox solutions',
    image: 'https://images.pexels.com/photos/3985163/pexels-photo-3985163.jpeg',
    link: '/products?category=digestive-disorders',
    type: 'seasonal',
    season: 'spring'
  },
  {
    id: 'mega-sale',
    title: 'Mega Health Sale',
    subtitle: 'Up to 50% Off',
    description: 'Limited time offer on premium homeopathic remedies',
    image: 'https://images.pexels.com/photos/4173251/pexels-photo-4173251.jpeg',
    link: '/products?sale=true',
    type: 'offer'
  },
  {
    id: 'new-arrivals',
    title: 'New Arrivals',
    subtitle: 'Latest Homeopathic Solutions',
    description: 'Discover our newest collection of natural remedies',
    image: 'https://images.pexels.com/photos/3683074/pexels-photo-3683074.jpeg',
    link: '/products?new=true',
    type: 'product'
  }
];

// Enhanced Products with more categories
export const mockProducts: Product[] = [
  // Respiratory Diseases
  {
    id: '1',
    name: 'Arsenicum Album 200C',
    price: 299,
    originalPrice: 399,
    image: 'https://images.pexels.com/photos/3683074/pexels-photo-3683074.jpeg',
    category: 'respiratory-diseases',
    subcategory: 'Asthma',
    brand: 'HomeoVital',
    form: 'Pellets',
    rating: 4.8,
    reviews: 156,
    description: 'Excellent remedy for asthma, anxiety, and digestive disorders.',
    ingredients: ['Arsenicum Album 200C'],
    usage: 'Take 3-5 pellets under tongue 3 times daily or as directed by physician.',
    inStock: true,
    isOnSale: true,
    salePercentage: 25,
    potency: '200C',
    size: '10g'
  },
  {
    id: '2',
    name: 'Antimonium Tartaricum 30C',
    price: 250,
    image: 'https://images.pexels.com/photos/3683081/pexels-photo-3683081.jpeg',
    category: 'respiratory-diseases',
    subcategory: 'Bronchitis',
    brand: 'NaturalHeal',
    form: 'Liquid',
    rating: 4.6,
    reviews: 89,
    description: 'Effective for bronchitis and respiratory congestion.',
    ingredients: ['Antimonium Tartaricum 30C'],
    usage: 'Take 5 drops in water 3 times daily.',
    inStock: true,
    potency: '30C',
    size: '30ml'
  },
  // Skin & Hair Care
  {
    id: '3',
    name: 'Graphites 200C',
    price: 320,
    image: 'https://images.pexels.com/photos/4041392/pexels-photo-4041392.jpeg',
    category: 'skin-hair-care',
    subcategory: 'Eczema',
    brand: 'SkinCare Plus',
    form: 'Pellets',
    rating: 4.7,
    reviews: 124,
    description: 'Natural remedy for eczema, psoriasis, and skin conditions.',
    ingredients: ['Graphites 200C'],
    usage: 'Take 3-5 pellets under tongue twice daily.',
    inStock: true,
    isFeatured: true,
    potency: '200C',
    size: '10g'
  },
  {
    id: '4',
    name: 'Sulphur 30C',
    price: 280,
    originalPrice: 350,
    image: 'https://images.pexels.com/photos/4041392/pexels-photo-4041392.jpeg',
    category: 'skin-hair-care',
    subcategory: 'Acne',
    brand: 'ClearSkin',
    form: 'Tablets',
    rating: 4.9,
    reviews: 203,
    description: 'Powerful remedy for acne, skin eruptions, and itching.',
    ingredients: ['Sulphur 30C'],
    usage: 'Take 2 tablets twice daily before meals.',
    inStock: true,
    isOnSale: true,
    salePercentage: 20,
    potency: '30C',
    size: '25g'
  },
  // Digestive Disorders
  {
    id: '5',
    name: 'Nux Vomica 200C',
    price: 310,
    image: 'https://images.pexels.com/photos/5938567/pexels-photo-5938567.jpeg',
    category: 'digestive-disorders',
    subcategory: 'Constipation',
    brand: 'DigestWell',
    form: 'Pellets',
    rating: 4.5,
    reviews: 167,
    description: 'Excellent for constipation, acidity, and digestive issues.',
    ingredients: ['Nux Vomica 200C'],
    usage: 'Take 3-5 pellets on empty stomach.',
    inStock: true,
    isBestSeller: true,
    potency: '200C',
    size: '10g'
  },
  {
    id: '6',
    name: 'Colocynthis 30C',
    price: 265,
    image: 'https://images.pexels.com/photos/5938567/pexels-photo-5938567.jpeg',
    category: 'digestive-disorders',
    subcategory: 'IBS',
    brand: 'GutHealth',
    form: 'Liquid',
    rating: 4.4,
    reviews: 98,
    description: 'Natural solution for IBS, colic, and abdominal pain.',
    ingredients: ['Colocynthis 30C'],
    usage: 'Take 5 drops in water when needed.',
    inStock: true,
    potency: '30C',
    size: '30ml'
  },
  // Women's Health
  {
    id: '7',
    name: 'Sepia 200C',
    price: 340,
    image: 'https://images.pexels.com/photos/3985163/pexels-photo-3985163.jpeg',
    category: 'womens-health',
    subcategory: 'PCOS',
    brand: 'WomenCare',
    form: 'Pellets',
    rating: 4.8,
    reviews: 145,
    description: 'Comprehensive remedy for women\'s hormonal issues.',
    ingredients: ['Sepia 200C'],
    usage: 'Take 3-5 pellets twice daily.',
    inStock: true,
    isFeatured: true,
    potency: '200C',
    size: '10g'
  },
  {
    id: '8',
    name: 'Pulsatilla 30C',
    price: 290,
    originalPrice: 360,
    image: 'https://images.pexels.com/photos/3985163/pexels-photo-3985163.jpeg',
    category: 'womens-health',
    subcategory: 'Menstrual Disorders',
    brand: 'FemCare',
    form: 'Tablets',
    rating: 4.6,
    reviews: 178,
    description: 'Gentle remedy for menstrual irregularities and mood swings.',
    ingredients: ['Pulsatilla 30C'],
    usage: 'Take 2 tablets three times daily.',
    inStock: true,
    isOnSale: true,
    salePercentage: 19,
    potency: '30C',
    size: '25g'
  },
  // Mental Wellness
  {
    id: '9',
    name: 'Ignatia 200C',
    price: 315,
    image: 'https://images.pexels.com/photos/3763188/pexels-photo-3763188.jpeg',
    category: 'mental-wellness',
    subcategory: 'Depression',
    brand: 'MindCare',
    form: 'Pellets',
    rating: 4.7,
    reviews: 134,
    description: 'Natural support for grief, depression, and emotional trauma.',
    ingredients: ['Ignatia 200C'],
    usage: 'Take 3-5 pellets as needed for emotional support.',
    inStock: true,
    potency: '200C',
    size: '10g'
  },
  {
    id: '10',
    name: 'Aconitum Napellus 30C',
    price: 275,
    image: 'https://images.pexels.com/photos/3763188/pexels-photo-3763188.jpeg',
    category: 'mental-wellness',
    subcategory: 'Anxiety',
    brand: 'CalmMind',
    form: 'Liquid',
    rating: 4.5,
    reviews: 112,
    description: 'Immediate relief for panic attacks and acute anxiety.',
    ingredients: ['Aconitum Napellus 30C'],
    usage: 'Take 5 drops under tongue during anxiety episodes.',
    inStock: true,
    isNew: true,
    potency: '30C',
    size: '30ml'
  },
  // Chronic Diseases
  {
    id: '11',
    name: 'Syzygium Jambolanum Q',
    price: 380,
    image: 'https://images.pexels.com/photos/4173251/pexels-photo-4173251.jpeg',
    category: 'chronic-diseases',
    subcategory: 'Diabetes',
    brand: 'ChronicCare',
    form: 'Mother Tincture',
    rating: 4.6,
    reviews: 156,
    description: 'Natural support for blood sugar management.',
    ingredients: ['Syzygium Jambolanum Q'],
    usage: 'Take 10 drops in water twice daily before meals.',
    inStock: true,
    isBestSeller: true,
    potency: 'Q',
    size: '30ml'
  },
  {
    id: '12',
    name: 'Rhus Toxicodendron 200C',
    price: 295,
    originalPrice: 370,
    image: 'https://images.pexels.com/photos/4173251/pexels-photo-4173251.jpeg',
    category: 'chronic-diseases',
    subcategory: 'Arthritis',
    brand: 'JointCare',
    form: 'Pellets',
    rating: 4.8,
    reviews: 189,
    description: 'Excellent remedy for joint pain and arthritis.',
    ingredients: ['Rhus Toxicodendron 200C'],
    usage: 'Take 3-5 pellets three times daily.',
    inStock: true,
    isOnSale: true,
    salePercentage: 20,
    potency: '200C',
    size: '10g'
  }
];

// Blog Posts
export const blogPosts: BlogPost[] = [
  {
    id: '1',
    title: 'Understanding Homeopathy: A Beginner\'s Guide',
    excerpt: 'Learn the fundamental principles of homeopathy and how it can benefit your health naturally.',
    content: 'Homeopathy is a system of natural medicine that has been used for over 200 years...',
    image: 'https://images.pexels.com/photos/3683074/pexels-photo-3683074.jpeg',
    author: 'Dr. Sarah Wilson',
    date: '2024-01-15',
    category: 'Education',
    readTime: '5 min read',
    tags: ['homeopathy', 'natural healing', 'wellness']
  },
  {
    id: '2',
    title: 'Natural Remedies for Common Cold and Flu',
    excerpt: 'Discover effective homeopathic treatments to boost your immunity and recover faster.',
    content: 'The common cold and flu are among the most frequent health complaints...',
    image: 'https://images.pexels.com/photos/4041392/pexels-photo-4041392.jpeg',
    author: 'Dr. Michael Chen',
    date: '2024-01-10',
    category: 'Health Tips',
    readTime: '4 min read',
    tags: ['cold', 'flu', 'immunity', 'natural remedies']
  },
  {
    id: '2',
    title: 'Natural Remedies for Common Cold and Flu',
    excerpt: 'Discover effective homeopathic treatments to boost your immunity and recover faster.',
    content: 'The common cold and flu are among the most frequent health complaints...',
    image: 'https://images.pexels.com/photos/4041392/pexels-photo-4041392.jpeg',
    author: 'Dr. Michael Chen',
    date: '2024-01-10',
    category: 'Health Tips',
    readTime: '4 min read',
    tags: ['cold', 'flu', 'immunity', 'natural remedies']
  },
   
];

// Team Members
export const teamMembers: TeamMember[] = [
  {
    id: '1',
    name: 'Dr. Sarah Wilson',
    designation: 'Chief Medical Officer & Senior Homeopath',
    image: 'https://images.pexels.com/photos/5327585/pexels-photo-5327585.jpeg',
    bio: 'Dr. Sarah Wilson is a distinguished homeopathic physician with over 15 years of clinical experience.',
    specialization: ['Chronic Diseases', 'Women\'s Health', 'Autoimmune Disorders'],
    experience: '15+ years',
    education: ['BHMS - National Institute of Homeopathy', 'Advanced Classical Homeopathy Certification'],
    achievements: ['Published 25+ research papers', 'Speaker at International Homeopathy Conferences']
  },
  {
    id: '2',
    name: 'Dr. Michael Chen',
    designation: 'Pediatric Homeopath',
    image: 'https://images.pexels.com/photos/5327921/pexels-photo-5327921.jpeg',
    bio: 'Dr. Michael Chen is a dedicated pediatric homeopath with a special focus on children\'s health.',
    specialization: ['Pediatric Care', 'ADHD', 'Autism Spectrum Disorders'],
    experience: '12+ years',
    education: ['BHMS - Government Homeopathic Medical College', 'Pediatric Homeopathy Specialization'],
    achievements: ['Certified Pediatric Homeopath', 'Research in Homeopathic Treatment of ADHD']
  }
];

// Clinics
export const clinics: Clinic[] = [
  {
    id: '1',
    name: 'HomeoVital Central Clinic',
    address: '123 Wellness Street, Medical District, City - 400001',
    phone: '+91 98765 43210',
    email: 'central@homeovital.com',
    hours: 'Mon-Sat: 9:00 AM - 7:00 PM, Sun: 10:00 AM - 4:00 PM',
    services: ['General Consultation', 'Chronic Disease Management', 'Women\'s Health'],
    doctors: ['Dr. Sarah Wilson', 'Dr. Michael Chen'],
    image: 'https://images.pexels.com/photos/4173251/pexels-photo-4173251.jpeg'
  }
];

// Testimonials
export const testimonials: Testimonial[] = [
  {
    id: '1',
    name: 'Priya Sharma',
    image: 'https://images.pexels.com/photos/3763188/pexels-photo-3763188.jpeg',
    rating: 5,
    feedback: 'Dr. Wilson\'s treatment completely transformed my health. After years of chronic fatigue, I finally feel energetic and healthy again.',
    condition: 'Chronic Fatigue Syndrome',
    location: 'Mumbai, India'
  },
  {
    id: '2',
    name: 'Rajesh Kumar',
    image: 'https://images.pexels.com/photos/3785079/pexels-photo-3785079.jpeg',
    rating: 5,
    feedback: 'My son\'s ADHD symptoms have improved dramatically with Dr. Chen\'s homeopathic treatment. No side effects, just natural healing.',
    condition: 'ADHD in Children',
    location: 'Delhi, India'
  },
  {
    id: '3',
    name: 'Anita Patel',
    image: 'https://images.pexels.com/photos/3985163/pexels-photo-3985163.jpeg',
    rating: 5,
    feedback: 'The PCOS treatment has been life-changing. My hormones are balanced and I feel like myself again.',
    condition: 'PCOS',
    location: 'Bangalore, India'
  }
];

// Services
export const services: Service[] = [
  {
    id: '1',
    name: 'General Consultation',
    description: 'Comprehensive health assessment and personalized treatment plan',
    shortDescription: 'Complete health evaluation with personalized remedy selection',
    price: 800,
    duration: '45 minutes',
    image: 'https://images.pexels.com/photos/5327585/pexels-photo-5327585.jpeg',
    features: ['Complete health evaluation', 'Personalized remedy selection', 'Follow-up guidance'],
    faqs: [
      {
        question: 'What should I bring to my consultation?',
        answer: 'Please bring any current medications, medical reports, and a list of your symptoms.'
      },
      {
        question: 'How long does the consultation take?',
        answer: 'A typical consultation lasts 45 minutes to ensure thorough assessment.'
      }
    ],
    category: 'consultation'
  },
  {
    id: '2',
    name: 'Chronic Disease Management',
    description: 'Long-term care for chronic conditions with regular monitoring',
    shortDescription: 'Specialized care for long-term health conditions',
    price: 1200,
    duration: '60 minutes',
    image: 'https://images.pexels.com/photos/4173251/pexels-photo-4173251.jpeg',
    features: ['Detailed case analysis', 'Constitutional treatment', 'Progress monitoring'],
    faqs: [
      {
        question: 'How often do I need follow-up appointments?',
        answer: 'Follow-up frequency depends on your condition, typically every 4-6 weeks initially.'
      }
    ],
    category: 'chronic-care'
  },
  {
    id: '3',
    name: 'Pediatric Care',
    description: 'Specialized homeopathic care for children and infants',
    shortDescription: 'Safe and gentle homeopathic care for children',
    price: 600,
    duration: '30 minutes',
    image: 'https://images.pexels.com/photos/3985163/pexels-photo-3985163.jpeg',
    features: ['Child-friendly approach', 'Safe natural remedies', 'Parent guidance'],
    faqs: [
      {
        question: 'Are homeopathic remedies safe for children?',
        answer: 'Yes, homeopathic remedies are completely safe for children of all ages.'
      }
    ],
    category: 'pediatric'
  },
  {
    id: '4',
    name: 'Women\'s Health',
    description: 'Comprehensive care for women\'s health concerns',
    shortDescription: 'Specialized homeopathic care for women\'s health',
    price: 900,
    duration: '50 minutes',
    image: 'https://images.pexels.com/photos/3985163/pexels-photo-3985163.jpeg',
    features: ['Hormonal balance', 'Reproductive health', 'Menstrual disorders'],
    faqs: [
      {
        question: 'Can homeopathy help with hormonal imbalances?',
        answer: 'Yes, homeopathy is very effective in treating hormonal imbalances naturally.'
      }
    ],
    category: 'womens-health'
  },
  {
    id: '5',
    name: 'Mental Health Counseling',
    description: 'Natural support for mental and emotional well-being',
    shortDescription: 'Natural support for mental and emotional wellness',
    price: 1000,
    duration: '55 minutes',
    image: 'https://images.pexels.com/photos/3763188/pexels-photo-3763188.jpeg',
    features: ['Stress management', 'Anxiety relief', 'Emotional support'],
    faqs: [
      {
        question: 'How does homeopathy help with mental health?',
        answer: 'Homeopathy treats the person as a whole, addressing both physical and mental symptoms.'
      }
    ],
    category: 'mental-health'
  },
  {
    id: '6',
    name: 'Skin & Hair Care',
    description: 'Natural treatments for skin and hair problems',
    shortDescription: 'Natural solutions for skin and hair concerns',
    price: 700,
    duration: '40 minutes',
    image: 'https://images.pexels.com/photos/4041392/pexels-photo-4041392.jpeg',
    features: ['Skin analysis', 'Natural remedies', 'Lifestyle guidance'],
    faqs: [
      {
        question: 'How long does it take to see results for skin conditions?',
        answer: 'Results vary, but most patients see improvement within 4-8 weeks of treatment.'
      }
    ],
    category: 'dermatology'
  }
];

// Knowledge Hub Categories
export const knowledgeHubCategories: KnowledgeHubCategory[] = [
  {
    id: 'education',
    name: 'Education',
    description: 'Learn about homeopathy principles and practices',
    image: 'https://images.pexels.com/photos/3683074/pexels-photo-3683074.jpeg',
    slug: 'education',
    postCount: 15
  },
  {
    id: 'health-tips',
    name: 'Health Tips',
    description: 'Practical tips for maintaining good health naturally',
    image: 'https://images.pexels.com/photos/4041392/pexels-photo-4041392.jpeg',
    slug: 'health-tips',
    postCount: 12
  },
  {
    id: 'case-studies',
    name: 'Case Studies',
    description: 'Real patient success stories and treatment outcomes',
    image: 'https://images.pexels.com/photos/5327585/pexels-photo-5327585.jpeg',
    slug: 'case-studies',
    postCount: 8
  },
  {
    id: 'research',
    name: 'Research',
    description: 'Latest research and scientific studies in homeopathy',
    image: 'https://images.pexels.com/photos/4173251/pexels-photo-4173251.jpeg',
    slug: 'research',
    postCount: 6
  }
];

// Expanded Blog Posts with category IDs
export const expandedBlogPosts: ExpandedBlogPost[] = [
  {
    ...blogPosts[0],
    categoryId: 'education'
  },
  {
    ...blogPosts[1],
    categoryId: 'health-tips'
  }
];

// Why Choose Us Points
export const whyChooseUsPoints = [
  {
    icon: 'UserCheck',
    title: 'Expert Doctors',
    description: 'Certified homeopathic physicians with 10+ years experience'
  },
  {
    icon: 'Clock',
    title: '24/7 Support',
    description: 'Round-the-clock patient care and emergency consultation'
  },
  {
    icon: 'Shield',
    title: 'Trusted by Thousands',
    description: 'Over 50,000 satisfied patients across the country'
  },
  {
    icon: 'Heart',
    title: 'Affordable Care',
    description: 'Quality healthcare at reasonable prices for everyone'
  },
  {
    icon: 'Award',
    title: 'FDA Approved',
    description: 'All our remedies are FDA approved and quality tested'
  },
  {
    icon: 'Leaf',
    title: 'Natural Healing',
    description: 'Safe, gentle, and effective natural treatment methods'
  }
];


