"use client";

import React, { createContext, useContext, useState, useEffect } from "react";

export type Language = "en" | "fa";
export type Theme = "light" | "dark";

interface Translations {
  navHome: string;
  navProperties: string;
  navAbout: string;
  navContact: string;
  heroTitle: string;
  heroSubtitle: string;
  filterLocation: string;
  filterType: string;
  filterPrice: string;
  allDistricts: string;
  allTypes: string;
  allPrices: string;
  searchBtn: string;
  categoryBuy: string;
  categoryRent: string;
  categoryMortgage: string;
  categorySell: string;
  sectionTitle: string;
  sectionSubtitle: string;
  bedsLabel: string;
  bathsLabel: string;
  areaLabel: string;
  sqmLabel: string;
  viewDetails: string;
  noProperties: string;
  ctaTitle: string;
  ctaText: string;
  formTitle: string;
  formName: string;
  formEmail: string;
  formPhone: string;
  formMessage: string;
  formSubmit: string;
  formSuccess: string;
  footerRights: string;
  footerOffice: string;
  districtKentron: string;
  districtArabkir: string;
  districtCascade: string;
  districtDavtashen: string;
  typeApartment: string;
  typeVilla: string;
  typePenthouse: string;
  priceUnder150: string;
  price150to300: string;
  price300to600: string;
  priceOver600: string;
  contactAdvisor: string;
  telegramBtn: string;
  instagramBtn: string;
  badgeBuy: string;
  badgeRent: string;
  badgeMortgage: string;
  badgeSell: string;
}

const translations: Record<Language, Translations> = {
  en: {
    navHome: "Home",
    navProperties: "Properties",
    navAbout: "About Us",
    navContact: "Contact",
    heroTitle: "Refined Luxury Living in Yerevan",
    heroSubtitle: "Arm Real Estate connects you to Yerevan's most exclusive properties, combining timeless European design with Armenian hospitality.",
    filterLocation: "Location",
    filterType: "Property Type",
    filterPrice: "Price Range",
    allDistricts: "All Districts",
    allTypes: "All Types",
    allPrices: "All Prices",
    searchBtn: "Search Properties",
    categoryBuy: "Buy",
    categoryRent: "Rent",
    categoryMortgage: "Mortgage",
    categorySell: "Sell",
    sectionTitle: "Featured Residences",
    sectionSubtitle: "Handpicked premium properties in Yerevan's prestigious quarters",
    bedsLabel: "Beds",
    bathsLabel: "Baths",
    areaLabel: "Area",
    sqmLabel: "m²",
    viewDetails: "Inquire Now",
    noProperties: "No properties match your active search filters. Try adjusting your settings.",
    ctaTitle: "Find Your Sanctuary in Yerevan",
    ctaText: "Arm Real Estate provides an elite standard of service for international buyers and local investors. Whether you are looking for a sleek apartment overlooking the Cascade, a historical Kentron residence, or a quiet villa in Arabkir, our expert bilingual advisors guide you at every step of your transaction.",
    formTitle: "Arrange a Consultation",
    formName: "Full Name",
    formEmail: "Email Address",
    formPhone: "Phone Number",
    formMessage: "Message / Specific Requirements",
    formSubmit: "Send Inquiry",
    formSuccess: "Thank you for reaching out. A senior advisor will contact you within 24 hours.",
    footerRights: "Arm Real Estate LLC. All rights reserved.",
    footerOffice: "Yerevan Office: 18 Abovyan Street, Kentron, Yerevan, Armenia",
    districtKentron: "Kentron (Downtown)",
    districtArabkir: "Arabkir",
    districtCascade: "Cascade / Monument",
    districtDavtashen: "Davtashen",
    typeApartment: "Apartment",
    typeVilla: "Villa",
    typePenthouse: "Penthouse",
    priceUnder150: "Under $150k",
    price150to300: "$150k - $300k",
    price300to600: "$300k - $600k",
    priceOver600: "$600k+",
    contactAdvisor: "Contact our Yerevan office directly:",
    telegramBtn: "Join Telegram Channel",
    instagramBtn: "Follow on Instagram",
    badgeBuy: "For Sale",
    badgeRent: "For Rent",
    badgeMortgage: "Mortgage",
    badgeSell: "Off-Market",
  },
  fa: {
    navHome: "صفحه اصلی",
    navProperties: "املاک برگزیده",
    navAbout: "درباره ما",
    navContact: "تماس با ما",
    heroTitle: "زندگی مجلل و متمایز در قلب ایروان",
    heroSubtitle: "املاک آرم شما را به منحصر‌به‌فردترین خانه‌های ایروان متصل می‌کند؛ تلفیقی از طراحی اصیل اروپایی و مهمان‌نوازی گرم ارمنی.",
    filterLocation: "منطقه",
    filterType: "نوع ملک",
    filterPrice: "محدوده قیمت",
    allDistricts: "همه محله‌ها",
    allTypes: "همه انواع",
    allPrices: "همه قیمت‌ها",
    searchBtn: "جستجوی املاک",
    categoryBuy: "خرید",
    categoryRent: "اجاره",
    categoryMortgage: "رهن",
    categorySell: "فروش",
    sectionTitle: "اقامتگاه‌های ویژه",
    sectionSubtitle: "مجموعه‌ای دست‌چین شده از املاک لوکس در مناطق معتبر ایروان",
    bedsLabel: "اتاق",
    bathsLabel: "حمام",
    areaLabel: "متراژ",
    sqmLabel: "متر مربع",
    viewDetails: "درخواست اطلاعات",
    noProperties: "ملکی متناسب با فیلترهای جستجوی شما یافت نشد. لطفاً فیلترها را تغییر دهید.",
    ctaTitle: "اقامتگاه رویایی خود را در ایروان بیابید",
    ctaText: "املاک آرم استانداردی نخبه از خدمات را به خریداران بین‌المللی و سرمایه‌گذاران محلی ارائه می‌دهد. چه به دنبال آپارتمانی مدرن با چشم‌انداز کاسکاد باشید، چه اقامتگاهی تاریخی در قلب کنترون یا ویلایی دنج در عربکیر، کارشناسان دوزبانه ما در تمام مسیر معامله راهنمای شما هستند.",
    formTitle: "تنظیم وقت مشاوره",
    formName: "نام و نام خانوادگی",
    formEmail: "نشانی ایمیل",
    formPhone: "شماره تماس",
    formMessage: "توضیحات / نیازمندی‌های خاص",
    formSubmit: "ارسال درخواست",
    formSuccess: "درخواست شما با موفقیت ثبت شد. مشاور ارشد ما در کمتر از ۲۴ ساعت با شما تماس خواهد گرفت.",
    footerRights: "شرکت املاک آرم. تمامی حقوق محفوظ است.",
    footerOffice: "دفتر ایروان: ارمنستان، ایروان، کنترون، خیابان ابویان، پلاک ۱۸",
    districtKentron: "کنترون (مرکز شهر)",
    districtArabkir: "عربکیر",
    districtCascade: "کاسکاد / مانیومنت",
    districtDavtashen: "داوتاشن",
    typeApartment: "آپارتمان",
    typeVilla: "ویلا",
    typePenthouse: "پنت‌هاوس",
    priceUnder150: "زیر ۱۵۰ هزار دلار",
    price150to300: "۱۵۰ تا ۳۰۰ هزار دلار",
    price300to600: "۳۰۰ تا ۶۰۰ هزار دلار",
    priceOver600: "بالای ۶۰۰ هزار دلار",
    contactAdvisor: "تماس مستقیم با دفتر ایروان:",
    telegramBtn: "عضویت در کانال تلگرام",
    instagramBtn: "صفحه اینستاگرام ما",
    badgeBuy: "فروشی",
    badgeRent: "اجاره‌ای",
    badgeMortgage: "رهنی",
    badgeSell: "واگذاری",
  },
};

interface LanguageContextProps {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: Translations;
  dir: "ltr" | "rtl";
  theme: Theme;
  setTheme: (theme: Theme) => void;
}

const LanguageContext = createContext<LanguageContextProps | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<Language>("en");
  const [theme, setThemeState] = useState<Theme>("light");

  // Load preferred language and theme from localStorage on client side
  useEffect(() => {
    const savedLang = localStorage.getItem("arm_realestate_lang") as Language;
    if (savedLang === "en" || savedLang === "fa") {
      setLanguageState(savedLang);
    }
    
    const savedTheme = localStorage.getItem("arm_realestate_theme") as Theme;
    if (savedTheme === "light" || savedTheme === "dark") {
      setThemeState(savedTheme);
    } else if (window.matchMedia("(prefers-color-scheme: dark)").matches) {
      setThemeState("dark");
    }
  }, []);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem("arm_realestate_lang", lang);
  };

  const setTheme = (newTheme: Theme) => {
    setThemeState(newTheme);
    localStorage.setItem("arm_realestate_theme", newTheme);
  };

  const dir = language === "fa" ? "rtl" : "ltr";

  // Update HTML dir, lang and theme attributes
  useEffect(() => {
    document.documentElement.dir = dir;
    document.documentElement.lang = language;
    
    // Add specific font classes
    if (language === "fa") {
      document.documentElement.classList.add("font-fa");
      document.documentElement.classList.remove("font-en");
    } else {
      document.documentElement.classList.add("font-en");
      document.documentElement.classList.remove("font-fa");
    }
  }, [language, dir]);

  useEffect(() => {
    if (theme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [theme]);

  const t = translations[language];

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t, dir, theme, setTheme }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
};
