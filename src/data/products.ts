export interface ProductSpec {
  label: string;
  value: string;
}

export interface ProductPart {
  name: string;
  description: string;
  image?: string;
}

export interface Product {
  id: string;
  name: string;
  category: string;
  subcategory: string;
  model: string;
  description: string;
  fullDescription: string;
  price: number;
  discountPrice?: number;
  discountPercent?: number;
  images: string[];
  videoUrl?: string;
  specs: ProductSpec[];
  parts: ProductPart[];
  features: string[];
  inStock: boolean;
  warranty: string;
  badge?: string;
}

export interface Category {
  id: string;
  name: string;
  icon: string;
  description: string;
  image: string;
}

export const categories: Category[] = [
  {
    id: "air-fryers",
    name: "Air Fryerlar",
    icon: "Wind",
    description: "Sog'lom ovqat tayyorlash uchun zamonaviy havo fritozlari",
    image: "/images/categories/air-fryer.jpg"
  },
  {
    id: "air-conditioners",
    name: "Konditsionerlar",
    icon: "Snowflake",
    description: "Uy va ofis uchun samarali konditsioner tizimlari",
    image: "/images/categories/ac.jpg"
  },
  {
    id: "refrigerators",
    name: "Muzlatgichlar",
    icon: "Thermometer",
    description: "Yuqori sifatli energiya tejovchi muzlatgichlar",
    image: "/images/categories/fridge.jpg"
  },
  {
    id: "washing-machines",
    name: "Kir yuvish mashinalari",
    icon: "Droplets",
    description: "Aqlli va tejamkor kir yuvish mashinalari",
    image: "/images/categories/washing.jpg"
  },
  {
    id: "kitchen",
    name: "Oshxona jihozlari",
    icon: "Utensils",
    description: "Zamonaviy oshxona uchun barcha kerakli jihozlar",
    image: "/images/categories/kitchen.jpg"
  },
  {
    id: "home-care",
    name: "Uy parvarishi",
    icon: "Home",
    description: "Uy tozalash va parvarish uchun texnikalar",
    image: "/images/categories/homecare.jpg"
  }
];

export const products: Product[] = [
  // AIR FRYERS
  {
    id: "futago-afr-9000",
    name: "FUTAGO Air Fryer",
    category: "air-fryers",
    subcategory: "Havo Fritozlari",
    model: "AFR-9000",
    description: "Ikki kamerali professional havo fritozi. Bir vaqtning o'zida ikki turli taom tayyorlash imkoniyati.",
    fullDescription: "AIWA FUTAGO AFR-9000 - bu ikki kamerali, yuqori quvvatli havo fritozi. 9 litr umumiy hajm (4.5L + 4.5L) va 2400W quvvat bilan bir vaqtning o'zida ikki turli taomni turli harorat va vaqtda tayyorlashingiz mumkin. Sync funksiyasi orqali ikkala kamera ham bir vaqtda tugaydi.",
    price: 5890000,
    discountPrice: 5290000,
    discountPercent: 10,
    images: [
      "/images/products/futago-1.jpg",
      "/images/products/futago-2.jpg",
      "/images/products/futago-3.jpg"
    ],
    videoUrl: "/videos/futago-demo.mp4",
    specs: [
      { label: "Quvvat", value: "2400W" },
      { label: "Hajm", value: "9L (4.5L + 4.5L)" },
      { label: "Dasturlar", value: "8 ta avtomatik dastur" },
      { label: "Boshqaruv", value: "Raqamli sensor" },
      { label: "Material", value: "Anti-fingerprint po'latdan" },
      { label: "Harorat", value: "60-230°C" },
      { label: "Vazn", value: "8.5 kg" },
      { label: "O'lchamlar", value: "42 x 38 x 32 cm" }
    ],
    parts: [
      { name: "Asosiy kamera", description: "4.5L hajmdagi keramik qoplangan kamera" },
      { name: "Ikkinchi kamera", description: "4.5L hajmdagi qo'shimcha kamera" },
      { name: "Grill panjara", description: "Po'latdan yasalgan grill panjara" },
      { name: "Avto-tozalash", description: "Bug' bilan avtomatik tozalash tizimi" },
      { name: "Sensor ekran", description: "7 dyuymli rangli sensor ekran" },
      { name: "Havo filtri", description: "Ko'p qatlamli havo tozalash filtri" }
    ],
    features: [
      "Sync funksiyasi - ikkala kama bir vaqtda tugaydi",
      "Dual Cook - bir xil sozlamalarda ikkala kamera",
      "Shake funksiyasi - taomni aralashtirish eslatmasi",
      "Avto-tozalash - bug' bilan tozalash",
      "Super Silent - jim ishlash rejimi",
      "270° ko'rish oynasi"
    ],
    inStock: true,
    warranty: "3 yil",
    badge: "Eng mashhur"
  },
  {
    id: "kumadai-afr-8000",
    name: "KUMADAI Air Fryer",
    category: "air-fryers",
    subcategory: "Havo Fritozlari",
    model: "AFR-8000",
    description: "AIWA KUMADAI AFR-8000 - 8 litr hajmdagi, 1800W quvvatli professional havo fritozi.",
    fullDescription: "AIWA KUMADAI AFR-8000 - 8 litr hajmdagi, 1800W quvvatli professional havo fritozi. 12 ta avtomatik pishirish dasturi bilan har qanday taomni mukammal tayyorlash imkoniyati. Anti-fingerprint po'latdan yasalgan korpus uzoq muddat xizmat qiladi.",
    price: 4290000,
    discountPrice: 3890000,
    discountPercent: 9,
    images: [
      "/images/products/kumadai-1.jpg",
      "/images/products/kumadai-2.jpg"
    ],
    videoUrl: "/videos/kumadai-demo.mp4",
    specs: [
      { label: "Quvvat", value: "1800W" },
      { label: "Hajm", value: "8L" },
      { label: "Dasturlar", value: "12 ta avtomatik dastur" },
      { label: "Boshqaruv", value: "Raqamli sensor" },
      { label: "Material", value: "Anti-fingerprint po'latdan" },
      { label: "Harorat", value: "60-230°C" },
      { label: "Vazn", value: "6.8 kg" },
      { label: "O'lchamlar", value: "38 x 35 x 30 cm" }
    ],
    parts: [
      { name: "Asosiy kamera", description: "8L hajmdagi keramik qoplangan kamera" },
      { name: "Grill panjara", description: "Po'latdan yasalgan grill panjara" },
      { name: "Tarelka", description: "Aylanuvchi shisha tarelka" },
      { name: "Sensor ekran", description: "5 dyuymli sensor ekran" },
      { name: "Havo filtri", description: "Ko'p qatlamli havo filtri" }
    ],
    features: [
      "12 ta avtomatik dastur",
      "Anti-fingerprint po'lat korpus",
      "Avto-tozalash funksiyasi",
      "Super Silent tizimi",
      "180° ko'rish oynasi",
      "24 soatga qadar taymer"
    ],
    inStock: true,
    warranty: "3 yil",
    badge: "Oila uchun"
  },
  {
    id: "chukuma-afr-7000",
    name: "CHUKUMA Air Fryer",
    category: "air-fryers",
    subcategory: "Havo Fritozlari",
    model: "AFR-7000",
    description: "O'rta oila uchun 7L hajmdagi havo fritozi. 8 ta avtomatik dastur.",
    fullDescription: "AIWA CHUKUMA AFR-7000 - 7 litr hajmdagi, 1800W quvvatli havo fritozi. O'rta kattalikdagi oilalar uchun ideal. 8 ta avtomatik dastur va raqamli boshqaruv paneli oson foydalanishni ta'minlaydi.",
    price: 3590000,
    discountPrice: 3190000,
    discountPercent: 11,
    images: [
      "/images/products/chukuma-1.jpg",
      "/images/products/chukuma-2.jpg"
    ],
    videoUrl: "/videos/chukuma-demo.mp4",
    specs: [
      { label: "Quvvat", value: "1800W" },
      { label: "Hajm", value: "7L" },
      { label: "Dasturlar", value: "8 ta avtomatik dastur" },
      { label: "Boshqaruv", value: "Raqamli sensor" },
      { label: "Material", value: "Plastik + Metal" },
      { label: "Harorat", value: "60-230°C" },
      { label: "Vazn", value: "5.5 kg" },
      { label: "O'lchamlar", value: "35 x 32 x 28 cm" }
    ],
    parts: [
      { name: "Asosiy kamera", description: "7L hajmdagi metal kamera" },
      { name: "Grill panjara", description: "Metal grill panjara" },
      { name: "Tarelka", description: "Aylanuvchi shisha tarelka" },
      { name: "Sensor ekran", description: "4 dyuymli sensor ekran" }
    ],
    features: [
      "8 ta avtomatik dastur",
      "Avto-tozalash funksiyasi",
      "Super Silent tizimi",
      "Ko'rish oynasi",
      "Harorat himoyasi"
    ],
    inStock: true,
    warranty: "2 yil"
  },
  {
    id: "mihariban-afr-6000",
    name: "MIHARIBAN Air Fryer",
    category: "air-fryers",
    subcategory: "Havo Fritozlari",
    model: "AFR-6000",
    description: "Kompakt 6L havo fritozi. 270° ko'rish oynasi bilan.",
    fullDescription: "AIWA MIHARIBAN AFR-6000 - 6 litr hajmdagi, 1700W quvvatli kompakt havo fritozi. 270° ko'rish oynasi orqali pishirish jarayonini to'liq kuzatishingiz mumkin. Ideal kichik oshxonalar uchun.",
    price: 2890000,
    discountPrice: 2590000,
    discountPercent: 10,
    images: [
      "/images/products/mihariban-1.jpg",
      "/images/products/mihariban-2.jpg"
    ],
    videoUrl: "/videos/mihariban-demo.mp4",
    specs: [
      { label: "Quvvat", value: "1700W" },
      { label: "Hajm", value: "6L" },
      { label: "Dasturlar", value: "8 ta avtomatik dastur" },
      { label: "Boshqaruv", value: "Raqamli sensor" },
      { label: "Material", value: "Plastik" },
      { label: "Harorat", value: "60-230°C" },
      { label: "Vazn", value: "4.2 kg" },
      { label: "O'lchamlar", value: "32 x 30 x 25 cm" }
    ],
    parts: [
      { name: "Asosiy kamera", description: "6L hajmdagi metal kamera" },
      { name: "Grill panjara", description: "Metal grill panjara" },
      { name: "270° oyna", description: "Panoramali ko'rish oynasi" },
      { name: "Sensor ekran", description: "3.5 dyuymli sensor ekran" }
    ],
    features: [
      "270° panoramali ko'rish oynasi",
      "8 ta avtomatik dastur",
      "Super Silent tizimi",
      "Avto-tozalash",
      "Kompakt o'lcham"
    ],
    inStock: true,
    warranty: "2 yil"
  },

  // AIR CONDITIONERS
  {
    id: "setsuair-pac-1000ph",
    name: "SETSU AIR Portativ Konditsioner",
    category: "air-conditioners",
    subcategory: "Portativ Konditsionerlar",
    model: "PAC-1000PH",
    description: "WiFi boshqaruvli, 9000 BTU quvvatli portativ konditsioner. Sovutish va isitish rejimi.",
    fullDescription: "AIWA SETSU AIR PAC-1000PH - 9000 BTU quvvatli, WiFi boshqaruvli portativ konditsioner. 25 kv.m gacha bo'lgan xonalarni samarali sovutadi. Isitish rejimi ham mavjud. R290 ekologik sovutuvchi suyuqlik ishlatiladi.",
    price: 6890000,
    discountPrice: 6190000,
    discountPercent: 10,
    images: [
      "/images/products/setsuair-1.jpg",
      "/images/products/setsuair-2.jpg"
    ],
    videoUrl: "/videos/setsuair-demo.mp4",
    specs: [
      { label: "Sovutish quvvati", value: "9000 BTU" },
      { label: "Isitish quvvati", value: "7000 BTU" },
      { label: "Quvvat iste'moli", value: "1005W (sovutish)" },
      { label: "WiFi", value: "Bor" },
      { label: "Rejimalar", value: "4 ta (sovutish, isitish, ventilyatsiya, namlik)" },
      { label: "Sovutuvchi", value: "R290 (ekologik)" },
      { label: "Maydon", value: "25 kv.m gacha" },
      { label: "O'lchamlar", value: "46 x 38 x 78 cm" }
    ],
    parts: [
      { name: "Kompressor", description: "Inverter kompressor" },
      { name: "Havo filtri", description: "Ko'p qatlamli havo filtri" },
      { name: "Koleso", description: "4 ta manevr koleso" },
      { name: "Pult", description: "Masofadan boshqaruv pulti" },
      { name: "Drenaj", description: "Avtomatik drenaj tizimi" }
    ],
    features: [
      "WiFi boshqaruv - telefondan boshqarish",
      "Isitish va sovutish rejimlari",
      "Avtomatik namlikni olib tashlash",
      "24 soat taymer",
      "Uyqu rejimi",
      "R290 ekologik sovutuvchi"
    ],
    inStock: true,
    warranty: "3 yil",
    badge: "Eng yaxshi"
  },
  {
    id: "yukiair-pac-1000p",
    name: "YUKI AIR Portativ Konditsioner",
    category: "air-conditioners",
    subcategory: "Portativ Konditsionerlar",
    model: "PAC-1000P",
    description: "WiFi boshqaruvli, 9000 BTU quvvatli portativ konditsioner.",
    fullDescription: "AIWA YUKI AIR PAC-1000P - 9000 BTU quvvatli, WiFi boshqaruvli portativ konditsioner. 25 kv.m gacha bo'lgan xonalarni samarali sovutadi. LED displey va sensor boshqaruv paneli.",
    price: 5890000,
    discountPrice: 5290000,
    discountPercent: 10,
    images: [
      "/images/products/yukiair-1.jpg",
      "/images/products/yukiair-2.jpg"
    ],
    videoUrl: "/videos/yukiair-demo.mp4",
    specs: [
      { label: "Sovutish quvvati", value: "9000 BTU" },
      { label: "Quvvat iste'moli", value: "835W" },
      { label: "WiFi", value: "Bor" },
      { label: "Rejimalar", value: "3 ta (sovutish, ventilyatsiya, namlik)" },
      { label: "Sovutuvchi", value: "R290 (ekologik)" },
      { label: "Maydon", value: "25 kv.m gacha" },
      { label: "Vazn", value: "28 kg" },
      { label: "O'lchamlar", value: "44 x 36 x 75 cm" }
    ],
    parts: [
      { name: "Kompressor", description: "Inverter kompressor" },
      { name: "Havo filtri", description: "Ko'p qatlamli havo filtri" },
      { name: "Koleso", description: "4 ta manevr koleso" },
      { name: "Pult", description: "Masofadan boshqaruv pulti" }
    ],
    features: [
      "WiFi boshqaruv",
      "Avtomatik namlikni olib tashlash",
      "24 soat taymer",
      "Uyqu rejimi",
      "LED displey"
    ],
    inStock: true,
    warranty: "3 yil"
  },

  // REFRIGERATORS
  {
    id: "ai-nf8400",
    name: "4-Eshikli Muzlatgich",
    category: "refrigerators",
    subcategory: "Muzlatgichlar",
    model: "AI-NF8400",
    description: "521L hajmdagi 4 eshikli premium muzlatgich. Zero Clearance texnologiyasi.",
    fullDescription: "AIWA AI-NF8400 - 521 litr hajmdagi 4 eshikli premium muzlatgich. Zero Clearance texnologiyasi orqali devorga yopishib o'rnatish mumkin. Multi-airflow sovutish tizimi va LED yoritish.",
    price: 15890000,
    discountPrice: 14290000,
    discountPercent: 10,
    images: [
      "/images/products/fridge-4door-1.jpg",
      "/images/products/fridge-4door-2.jpg"
    ],
    videoUrl: "/videos/fridge-demo.mp4",
    specs: [
      { label: "Umumiy hajm", value: "521L" },
      { label: "Sovutish tizimi", value: "No Frost" },
      { label: "Energiya klassi", value: "E" },
      { label: "Yoritish", value: "LED" },
      { label: "O'lchamlar", value: "190 x 83 x 64 cm" },
      { label: "Vazn", value: "95 kg" },
      { label: "Shovqin", value: "42 dB" },
      { label: "Zero Clearance", value: "Bor" }
    ],
    parts: [
      { name: "Sovutish kamerasi", description: "350L hajmdagi sovutish kamerasi" },
      { name: "Muzlatish kamerasi", description: "171L hajmdagi muzlatish kamerasi" },
      { name: "T-Temp", description: "3 ta haroratli saqlash tortmasi" },
      { name: "Inverter", description: "Invertor kompressor" },
      { name: "Havo filtri", description: "Antibakterial havo filtri" }
    ],
    features: [
      "Zero Clearance - devorga yopishib o'rnatish",
      "Multi-airflow sovutish",
      "Avtomatik muz eritish",
      "LED yoritish",
      "T-Temp tortma - 3 harorat",
      "Antibakterial ishlov"
    ],
    inStock: true,
    warranty: "5 yil",
    badge: "Premium"
  },

  // WASHING MACHINES
  {
    id: "aw-web11-8080",
    name: "Aqlli Kir Yuvish Mashinasi",
    category: "washing-machines",
    subcategory: "Kir Yuvish Mashinalari",
    model: "AW-WEB11-8080",
    description: "11 kg katta hajmli, to'liq avtomatik aqlli kir yuvish mashinasi.",
    fullDescription: "AIWA AW-WEB11-8080 - 11 kg katta hajmli, to'liq avtomatik aqlli kir yuvish mashinasi. 16 ta yuvish dasturi va antibakterial pulsator. Energiya tejamkor va ekologik toza.",
    price: 9890000,
    discountPrice: 8890000,
    discountPercent: 10,
    images: [
      "/images/products/washing-1.jpg",
      "/images/products/washing-2.jpg"
    ],
    videoUrl: "/videos/washing-demo.mp4",
    specs: [
      { label: "Yuklash hajmi", value: "11 kg" },
      { label: "Dasturlar", value: "16 ta" },
      { label: "Motor", value: "Inverter" },
      { label: "Aylanish tezligi", value: "1200 ayl/min" },
      { label: "Energiya klassi", value: "A+++" },
      { label: "Shovqin", value: "48 dB" },
      { label: "O'lchamlar", value: "60 x 60 x 85 cm" },
      { label: "Vazn", value: "65 kg" }
    ],
    parts: [
      { name: "Baraban", description: "Katta hajmli baraban" },
      { name: "Pulsator", description: "Antibakterial pulsator" },
      { name: "Motor", description: "Inverter motor" },
      { name: "Dispenser", description: "Avtomatik detergent dispenser" },
      { name: "Filtr", description: "Ko'p qatlamli suv filtri" }
    ],
    features: [
      "16 ta yuvish dasturi",
      "Antibakterial pulsator",
      "Inverter motor - tejamkor",
      "Tez quritish",
      "Aqlli boshqaruv",
 "48 dB jim ishlash"
    ],
    inStock: true,
    warranty: "5 yil",
    badge: "Oila uchun"
  },
  {
    id: "awg100-1271dp",
    name: "Front Kir Yuvish Mashinasi",
    category: "washing-machines",
    subcategory: "Kir Yuvish Mashinalari",
    model: "AWG100-1271DP",
    description: "10 kg hajmdagi front yuklashli kir yuvish mashinasi.",
    fullDescription: "AIWA AWG100-1271DP - 10 kg hajmdagi front yuklashli, to'liq avtomatik kir yuvish mashinasi. 1400 ayl/min tezlikda aylanish va 12 ta yuvish dasturi.",
    price: 8590000,
    discountPrice: 7690000,
    discountPercent: 10,
    images: [
      "/images/products/washing-front-1.jpg",
      "/images/products/washing-front-2.jpg"
    ],
    videoUrl: "/videos/washing-front-demo.mp4",
    specs: [
      { label: "Yuklash hajmi", value: "10 kg" },
      { label: "Dasturlar", value: "12 ta" },
      { label: "Motor", value: "Inverter" },
      { label: "Aylanish tezligi", value: "1400 ayl/min" },
      { label: "Energiya klassi", value: "A++" },
      { label: "Shovqin", value: "52 dB" },
      { label: "O'lchamlar", value: "60 x 55 x 85 cm" },
      { label: "Vazn", value: "70 kg" }
    ],
    parts: [
      { name: "Baraban", description: "Nerjaveyka baraban" },
      { name: "Motor", description: "Inverter motor" },
      { name: "Dispenser", description: "3 kamerali dispenser" },
      { name: "Eshik", description: "Katta eshik oynasi" }
    ],
    features: [
      "12 ta yuvish dasturi",
      "Inverter motor",
      "Tez aylanish - 1400 ayl/min",
      "Bolalar qulfi",
      "Kechki rejim"
    ],
    inStock: true,
    warranty: "5 yil"
  },

  // KITCHEN
  {
    id: "kawakto-akt-3000d",
    name: "Raqamli Elektr Choynak",
    category: "kitchen",
    subcategory: "Choynaklar",
    model: "AKT-3000D",
    description: "1.7L hajmdagi raqamli elektr choynak. 60-100°C harorat sozlamalari.",
    fullDescription: "AIWA KAWAKO AKT-3000D - 1.7L hajmdagi raqamli elektr choynak. 60 dan 100°C gacha haroratni sozlash imkoniyati. Anti-fingerprint po'latdan yaslangan.",
    price: 890000,
    discountPrice: 790000,
    discountPercent: 11,
    images: [
      "/images/products/kettle-1.jpg",
      "/images/products/kettle-2.jpg"
    ],
    videoUrl: "/videos/kettle-demo.mp4",
    specs: [
      { label: "Quvvat", value: "2200W" },
      { label: "Hajm", value: "1.7L" },
      { label: "Harorat", value: "60-100°C" },
      { label: "Material", value: "Anti-fingerprint po'lat" },
      { label: "Boshqaruv", value: "Raqamli" },
      { label: "Vazn", value: "1.2 kg" },
      { label: "O'lchamlar", value: "22 x 16 x 25 cm" }
    ],
    parts: [
      { name: "Korpus", description: "Po'lat korpus" },
      { name: "Element", description: "Yashirin element" },
      { name: "Filtr", description: "Ko'p qatlamli filtr" },
      { name: "Displey", description: "LED displey" }
    ],
    features: [
      "60-100°C harorat sozlamalari",
      "Issiq saqlash funksiyasi",
      "Avto o'chish",
      "Anti-fingerprint po'lat",
      "LED displey"
    ],
    inStock: true,
    warranty: "2 yil"
  },
  {
    id: "koryu-ajc-6000",
    name: "Professional Sitrus Squeeze",
    category: "kitchen",
    subcategory: "Squeeze",
    model: "AJC-6000",
    description: "1000W professional lever-action sitrus squeeze.",
    fullDescription: "AIWA KORYU AJC-6000 - 1000W quvvatli professional lever-action sitrus squeeze. To'liq po'latdan yaslangan. Restoran va kafe uchun ideal.",
    price: 2890000,
    discountPrice: 2590000,
    discountPercent: 10,
    images: [
      "/images/products/juicer-1.jpg",
      "/images/products/juicer-2.jpg"
    ],
    videoUrl: "/videos/juicer-demo.mp4",
    specs: [
      { label: "Quvvat", value: "1000W" },
      { label: "Tizim", value: "Lever-action" },
      { label: "Filtr", value: "Sozlanadigan" },
      { label: "Material", value: "To'liq po'lat" },
      { label: "BPA Free", value: "Ha" },
      { label: "Vazn", value: "6.5 kg" },
      { label: "O'lchamlar", value: "30 x 25 x 45 cm" }
    ],
    parts: [
      { name: "Korpus", description: "Po'lat korpus" },
      { name: "Konus", description: "Po'lat konus" },
      { name: "Filtr", description: "Sozlanadigan filtr" },
      { name: "Raf", description: "Anti-drip tizimi" }
    ],
    features: [
      "1000W professional motor",
      "Lever-action tizim",
      "Sozlanadigan filtr",
      "To'liq po'lat",
      "BPA Free",
      "Anti-drip tizimi"
    ],
    inStock: true,
    warranty: "3 yil",
    badge: "Professional"
  },
  {
    id: "tetsu-asm-750",
    name: "3-in-1 Sendvich Maker",
    category: "kitchen",
    subcategory: "Sendvich Makerlar",
    model: "ASM-750",
    description: "750W 3-in-1 sendvich, grill va vafli maker.",
    fullDescription: "AIWA TETSU ASM-750 - 750W quvvatli 3-in-1 universal qurilma. Sendvich, grill va vafli tayyorlash uchun almashtiriladigan plitalar.",
    price: 1290000,
    discountPrice: 1150000,
    discountPercent: 11,
    images: [
      "/images/products/sandwich-1.jpg",
      "/images/products/sandwich-2.jpg"
    ],
    videoUrl: "/videos/sandwich-demo.mp4",
    specs: [
      { label: "Quvvat", value: "750W" },
      { label: "Funktsiyalar", value: "3 ta (sendvich, grill, vafli)" },
      { label: "Plitalar", value: "Almashtiriladigan" },
      { label: "Material", value: "Anti-fingerprint po'lat" },
      { label: "Qoplash", value: "Non-stick" },
      { label: "Vazn", value: "2.8 kg" },
      { label: "O'lchamlar", value: "28 x 25 x 12 cm" }
    ],
    parts: [
      { name: "Plitalar", description: "3 juft almashtiriladigan plitalar" },
      { name: "Korpus", description: "Po'lat korpus" },
      { name: "Kabel", description: "Kabel saqlash joyi" },
      { name: "Indikator", description: "LED indikator" }
    ],
    features: [
      "3 ta funktsiya birida",
      "Almashtiriladigan plitalar",
      "Non-stick qoplash",
      "Anti-fingerprint po'lat",
      "Kabel saqlash joyi"
    ],
    inStock: true,
    warranty: "2 yil"
  },
  {
    id: "namicook-mw-200sl",
    name: "Mikroto'lqinli Pech",
    category: "kitchen",
    subcategory: "Mikroto'lqinli Pechlar",
    model: "MW-200SL",
    description: "20L hajmdagi mikroto'lqinli pech + grill funktsiyasi.",
    fullDescription: "AIWA NAMICOOK MW-200SL - 20L hajmdagi mikroto'lqinli pech. 700W mikroto'lqin va 800W grill funktsiyasi. 8 ta avtomatik dastur.",
    price: 1890000,
    discountPrice: 1690000,
    discountPercent: 11,
    images: [
      "/images/products/microwave-1.jpg",
      "/images/products/microwave-2.jpg"
    ],
    videoUrl: "/videos/microwave-demo.mp4",
    specs: [
      { label: "Quvvat MW", value: "700W" },
      { label: "Quvvat Grill", value: "800W" },
      { label: "Hajm", value: "20L" },
      { label: "Dasturlar", value: "8 ta" },
      { label: "Material", value: "Po'lat + shisha" },
      { label: "Vazn", value: "12 kg" },
      { label: "O'lchamlar", value: "45 x 35 x 28 cm" }
    ],
    parts: [
      { name: "Kamera", description: "20L kamera" },
      { name: "Tarelka", description: "25.5cm shisha tarelka" },
      { name: "Grill", description: "Po'lat grill panjara" },
      { name: "Displey", description: "LED displey" }
    ],
    features: [
      "Mikroto'lqin + Grill",
      "8 ta avtomatik dastur",
      "Erish funktsiyasi",
      "LED displey",
      "Oson tozalash"
    ],
    inStock: true,
    warranty: "2 yil"
  },
  {
    id: "senju-optima-mpc-600",
    name: "Multicooker",
    category: "kitchen",
    subcategory: "Multicookerlar",
    model: "MPC-600",
    description: "6L hajmdagi 12 funktsiyali multicooker.",
    fullDescription: "AIWA SENJU OPTIMA MPC-600 - 6L hajmdagi 12 funktsiyali multicooker. LED sensor boshqaruv va o'z dasturlaringizni saqlash imkoniyati.",
    price: 2490000,
    discountPrice: 2190000,
    discountPercent: 12,
    images: [
      "/images/products/multicooker-1.jpg",
      "/images/products/multicooker-2.jpg"
    ],
    videoUrl: "/videos/multicooker-demo.mp4",
    specs: [
      { label: "Hajm", value: "6L" },
      { label: "Funktsiyalar", value: "12 ta" },
      { label: "Quvvat", value: "1000W" },
      { label: "Boshqaruv", value: "LED sensor" },
      { label: "Material", value: "Senshiruba po'lat" },
      { label: "Vazn", value: "5.5 kg" },
      { label: "O'lchamlar", value: "35 x 30 x 28 cm" }
    ],
    parts: [
      { name: "Qopqog'i", description: "10mm po'lat qopqog'i" },
      { name: "Idish", description: "10mm po'lat idish" },
      { name: "Panel", description: "LED sensor panel" },
      { name: "Korpus", description: "0.35mm po'lat korpus" }
    ],
    features: [
      "12 ta avtomatik funktsiya",
      "Dasturlarni saqlash",
      "Senshiruba dizayn",
      "LED sensor boshqaruv",
      "BPA Free"
    ],
    inStock: true,
    warranty: "3 yil"
  },

  // HOME CARE
  {
    id: "midis-pro-vacuum",
    name: "Nam va Quruq Changyutgich",
    category: "home-care",
    subcategory: "Changyutgichlar",
    model: "MIDIS PRO",
    description: "Professional nam va quruq changyutgich. 2000W quvvat.",
    fullDescription: "AIWA MIDIS PRO - professional nam va quruq changyutgich. 2000W quvvat va HEPA filtr. Katta hajmdi chang yig'uvchi.",
    price: 3290000,
    discountPrice: 2890000,
    discountPercent: 12,
    images: [
      "/images/products/vacuum-1.jpg",
      "/images/products/vacuum-2.jpg"
    ],
    videoUrl: "/videos/vacuum-demo.mp4",
    specs: [
      { label: "Quvvat", value: "2000W" },
      { label: "Siqim kuchi", value: "25 kPa" },
      { label: "Hajm", value: "5L" },
      { label: "Filtr", value: "HEPA 13" },
      { label: "Shovqin", value: "68 dB" },
      { label: "Vazn", value: "4.5 kg" },
      { label: "Kabel", value: "8 metr" }
    ],
    parts: [
      { name: "Motor", description: "2000W motor" },
      { name: "Bak", description: "5L chang yig'uvchi" },
      { name: "Filtr", description: "HEPA 13 filtr" },
      { name: "Nasos", description: "Nam yuvish nasosi" }
    ],
    features: [
      "Nam va quruq tozalash",
      "HEPA 13 filtratsiya",
      "2000W quvvat",
      "8 metr kabel",
      "Katta bak"
    ],
    inStock: true,
    warranty: "3 yil"
  }
];

export const PRODUCTS_STORAGE_KEY = "klimat-products";
export const CATEGORIES_STORAGE_KEY = "klimat-categories";
const PLACEHOLDER_PRODUCT_IMAGE = "/images/placeholder-product.jpg";

const hasRealProductImage = (product: Product): boolean => {
  if (!Array.isArray(product.images) || product.images.length === 0) return false;
  return product.images.some((img) => {
    if (typeof img !== "string") return false;
    const normalized = img.trim().toLowerCase();
    if (!normalized) return false;
    return normalized !== PLACEHOLDER_PRODUCT_IMAGE;
  });
};

const filterProductsWithImage = (list: Product[]): Product[] => {
  return list.filter(hasRealProductImage);
};

const readProductsFromStorage = (): Product[] | null => {
  if (typeof window === "undefined") {
    return null;
  }

  try {
    const stored = localStorage.getItem(PRODUCTS_STORAGE_KEY);
    if (!stored) {
      return null;
    }

    const parsed = JSON.parse(stored) as Product[];
    if (!Array.isArray(parsed)) {
      return null;
    }

    return parsed;
  } catch {
    return null;
  }
};

export const getAllProducts = (): Product[] => {
  const source = readProductsFromStorage() || products;
  return filterProductsWithImage(source);
};

export const saveProducts = (nextProducts: Product[]): void => {
  if (typeof window === "undefined") {
    return;
  }
  localStorage.setItem(PRODUCTS_STORAGE_KEY, JSON.stringify(filterProductsWithImage(nextProducts)));
};

const readCategoriesFromStorage = (): Category[] | null => {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(CATEGORIES_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Category[];
    if (!Array.isArray(parsed)) return null;
    return parsed;
  } catch {
    return null;
  }
};

export const getAllCategories = (): Category[] => {
  return readCategoriesFromStorage() || categories;
};

export const saveCategories = (nextCategories: Category[]): void => {
  if (typeof window === "undefined") return;
  localStorage.setItem(CATEGORIES_STORAGE_KEY, JSON.stringify(nextCategories));
};

export const getProductById = (id: string): Product | undefined => {
  return getAllProducts().find(p => p.id === id);
};

export const getProductsByCategory = (categoryId: string): Product[] => {
  return getAllProducts().filter(p => p.category === categoryId);
};

export const getFeaturedProducts = (): Product[] => {
  return getAllProducts().filter(p => p.badge).slice(0, 6);
};

export const getDiscountedProducts = (): Product[] => {
  return getAllProducts().filter(p => p.discountPrice).slice(0, 6);
};

export const formatPrice = (price: number): string => {
  return new Intl.NumberFormat('uz-UZ').format(price);
};
