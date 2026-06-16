export interface Property {
  id: string;
  priceUSD: number;
  priceAMD: number;
  beds: number;
  baths: number;
  sqm: number;
  image: string;
  typeKey: "apartment" | "villa" | "penthouse";
  locationKey: "kentron" | "arabkir" | "cascade" | "davtashen";
  categoryKey: "buy" | "rent" | "mortgage" | "sell";
  title: {
    en: string;
    fa: string;
  };
  description: {
    en: string;
    fa: string;
  };
  features: {
    en: string[];
    fa: string[];
  };
}

export const YEREVAN_PROPERTIES: Property[] = [
  {
    id: "prop-1",
    priceUSD: 850000,
    priceAMD: 329800000,
    beds: 3,
    baths: 3.5,
    sqm: 210,
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=800&q=80",
    typeKey: "penthouse",
    locationKey: "cascade",
    categoryKey: "buy",
    title: {
      en: "The Cascade Glass Penthouse",
      fa: "پنت‌هاوس شیشه‌ای کاسکاد",
    },
    description: {
      en: "A stunning triplex penthouse with wrap-around glass walls offering an unobstructed panoramic view of Cascade Monument and Mount Ararat.",
      fa: "یک پنت‌هاوس سه‌طبقه خیره‌کننده با دیوارهای شیشه‌ای دورتادور، با نمای پانورامای بدون مانع از بنای کاسکاد و کوه آرارات.",
    },
    features: {
      en: ["Ararat View", "Private Elevator", "Smart Home System", "Rooftop Terrace"],
      fa: ["چشم‌انداز آرارات", "آسانسور اختصاصی", "سیستم خانه هوشمند", "تراس روی پشت‌بام"],
    },
  },
  {
    id: "prop-2",
    priceUSD: 3200, // Monthly Rent
    priceAMD: 1240000,
    beds: 2,
    baths: 2,
    sqm: 115,
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=800&q=80",
    typeKey: "apartment",
    locationKey: "kentron",
    categoryKey: "rent",
    title: {
      en: "Luxury Residence on Abovyan Street",
      fa: "آپارتمان لوکس در خیابان ابویان",
    },
    description: {
      en: "Chic contemporary apartment located in a historical building. Features high ceilings, Italian marble flooring, and concierge service.",
      fa: "آپارتمانی شیک و معاصر واقع در یک ساختمان تاریخی. دارای سقف‌های بلند، کف‌سازی سنگ مرمر ایتالیایی و خدمات نگهبانی ۲۴ ساعته.",
    },
    features: {
      en: ["Historical Building", "24/7 Security", "Italian Furniture", "Balcony"],
      fa: ["ساختمان تاریخی", "امنیت ۲۴ ساعته", "مبلمان ایتالیایی", "بالکن"],
    },
  },
  {
    id: "prop-3",
    priceUSD: 580000,
    priceAMD: 225000000,
    beds: 5,
    baths: 4,
    sqm: 320,
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80",
    typeKey: "villa",
    locationKey: "arabkir",
    categoryKey: "buy",
    title: {
      en: "Arabkir Stone Mansion",
      fa: "عمارت سنگی عربکیر",
    },
    description: {
      en: "Designed with traditional Armenian tufa stone accents, this architectural masterpiece has a heated pool, private garden, and wine cellar.",
      fa: "این شاهکار معماری که با سنگ سنتی توفای ارمنی طراحی شده، دارای استخر آب گرم، باغ اختصاصی و زیرزمین سنتی شراب است.",
    },
    features: {
      en: ["Heated Pool", "Private Garden", "Tufa Architecture", "Wine Cellar"],
      fa: ["استخر آب‌گرم", "باغ اختصاصی", "معماری با سنگ توفا", "سرداب شراب"],
    },
  },
  {
    id: "prop-4",
    priceUSD: 450000,
    priceAMD: 174600000,
    beds: 2,
    baths: 2,
    sqm: 95,
    image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=800&q=80",
    typeKey: "apartment",
    locationKey: "kentron",
    categoryKey: "mortgage",
    title: {
      en: "Northern Avenue High-End Apartment",
      fa: "آپارتمان مدرن در خیابان شمالی",
    },
    description: {
      en: "Located on Yerevan's premier luxury pedestrian street. Available with attractive mortgage terms from major Armenian banks.",
      fa: "واقع در لوکس‌ترین خیابان پیاده‌راه ایروان. قابل واگذاری با شرایط تسهیلات مسکن جذاب از بانک‌های معتبر ارمنستان.",
    },
    features: {
      en: ["Pedestrian Zone", "Underground Parking", "Mortgage Approved", "Fully Serviced"],
      fa: ["منطقه پیاده‌رو", "پارکینگ زیرزمینی", "تسهیلات بانکی فعال", "خدمات کامل ساختمان"],
    },
  },
  {
    id: "prop-5",
    priceUSD: 195000,
    priceAMD: 756600000,
    beds: 2,
    baths: 1,
    sqm: 78,
    image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80",
    typeKey: "apartment",
    locationKey: "davtashen",
    categoryKey: "buy",
    title: {
      en: "Modern Apartment with Hrazdan Canyon View",
      fa: "آپارتمان مدرن با نمای دره هرازدان",
    },
    description: {
      en: "Minimalist and light-filled apartment in Davtashen. Offers panoramic view of the Hrazdan gorge and a large terrace.",
      fa: "آپارتمانی مینیمال و پر از نور طبیعی در داوتاشن. دارای دید پانوراما از دره هرازدان و یک بالکن بزرگ.",
    },
    features: {
      en: ["Canyon View", "Large Balcony", "Minimalist Design", "Quiet Area"],
      fa: ["دید دره هرازدان", "بالکن بزرگ", "طراحی مینیمال", "منطقه آرام"],
    },
  },
  {
    id: "prop-6",
    priceUSD: 1200, // Monthly Rent
    priceAMD: 465000,
    beds: 1,
    baths: 1,
    sqm: 55,
    image: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=800&q=80",
    typeKey: "apartment",
    locationKey: "kentron",
    categoryKey: "rent",
    title: {
      en: "Amiryan Street Luxury Studio",
      fa: "استودیوی مجلل در خیابان امیریان",
    },
    description: {
      en: "Steps away from Republic Square, this premium studio features custom designer furniture and high-end integrated appliances.",
      fa: "فقط چند قدم دورتر از میدان جمهوری، این سوئیت مجلل دارای مبلمان طراحان معروف و وسایل توکار باکیفیت است.",
    },
    features: {
      en: ["Republic Square Nearby", "Designer Kitchen", "Fully Furnished", "High-speed Fiber"],
      fa: ["نزدیک میدان جمهوری", "آشپزخانه مدرن", "کاملاً مبله", "اینترنت فیبر نوری"],
    },
  },
  {
    id: "prop-7",
    priceUSD: 1250000,
    priceAMD: 485000000,
    beds: 6,
    baths: 6.5,
    sqm: 480,
    image: "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=800&q=80",
    typeKey: "villa",
    locationKey: "cascade",
    categoryKey: "sell",
    title: {
      en: "Exclusive Hilltop Villa in Monument",
      fa: "ویلای اختصاصی تپه مانیومنت",
    },
    description: {
      en: "An extraordinary private estate located in the elite Monument neighborhood. Sweeping Ararat vistas, smart pool, and sauna.",
      fa: "یک عمارت خصوصی خارق‌العاده واقع در محله اشرافی مانیومنت. چشم‌اندازهای بیکران از کوه آرارات، استخر هوشمند و سونا.",
    },
    features: {
      en: ["Sauna & Spa", "Infinity Pool", "Hilltop Privacy", "Ararat Panorama"],
      fa: ["سونا و اسپا", "استخر بینهایت", "حریم خصوصی تپه", "پانورامای آرارات"],
    },
  },
  {
    id: "prop-8",
    priceUSD: 290000,
    priceAMD: 112500000,
    beds: 3,
    baths: 2,
    sqm: 125,
    image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=800&q=80",
    typeKey: "apartment",
    locationKey: "arabkir",
    categoryKey: "mortgage",
    title: {
      en: "Bagramyan Avenue Spacious Residence",
      fa: "آپارتمان جادار در خیابان باگرامیان",
    },
    description: {
      en: "Elegant apartment with premium wood finishing, situated close to the English School and subway. Mortgage options available.",
      fa: "آپارتمانی مجلل با روکش‌های چوبی مرغوب، واقع در نزدیکی مدرسه انگلیسی و ایستگاه مترو. شرایط خرید اقساطی فعال است.",
    },
    features: {
      en: ["Subway Access", "Suburban Feel", "Mortgage Ready", "Wood Finishes"],
      fa: ["دسترسی به مترو", "احساس آرامش حومه", "تسهیلات بانکی", "جزئیات تمام چوب"],
    },
  },
];
