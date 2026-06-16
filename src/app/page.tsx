"use client";

import React, { useState, useMemo } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { 
  MapPin, 
  BedDouble, 
  Bath, 
  Maximize2, 
  Globe, 
  Send, 
  Phone, 
  Mail, 
  ChevronDown, 
  Check, 
  ArrowRight,
  ArrowLeft,
  X,
  Building,
  Sun,
  Moon
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { YEREVAN_PROPERTIES, Property } from "@/data/properties";

export default function Home() {
  const { language, setLanguage, t, dir, theme, setTheme } = useLanguage();

  // Search filter states
  const [filterLocation, setFilterLocation] = useState<string>("all");
  const [filterType, setFilterType] = useState<string>("all");
  const [filterPrice, setFilterPrice] = useState<string>("all");

  // Category filter state (Buy, Rent, Mortgage, Sell)
  const [selectedCategory, setSelectedCategory] = useState<string>("all");

  // Detail Modal property state
  const [activeInquiryProperty, setActiveInquiryProperty] = useState<Property | null>(null);

  // Inquiry Form state
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: ""
  });
  const [formSubmitted, setFormSubmitted] = useState(false);

  // Search submission state (to trigger filtering only on button click for realistic experience)
  const [searchTrigger, setSearchTrigger] = useState({
    location: "all",
    type: "all",
    price: "all"
  });

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setSearchTrigger({
      location: filterLocation,
      type: filterType,
      price: filterPrice
    });
  };

  const resetFilters = () => {
    setFilterLocation("all");
    setFilterType("all");
    setFilterPrice("all");
    setSelectedCategory("all");
    setSearchTrigger({
      location: "all",
      type: "all",
      price: "all"
    });
  };

  // Filtered Properties List
  const filteredProperties = useMemo(() => {
    return YEREVAN_PROPERTIES.filter((prop) => {
      // 1. Category tab filter (Buy, Rent, Mortgage, Sell)
      if (selectedCategory !== "all" && prop.categoryKey !== selectedCategory) {
        return false;
      }
      
      // 2. Location filter
      if (searchTrigger.location !== "all" && prop.locationKey !== searchTrigger.location) {
        return false;
      }

      // 3. Property Type filter
      if (searchTrigger.type !== "all" && prop.typeKey !== searchTrigger.type) {
        return false;
      }

      // 4. Price Range filter
      if (searchTrigger.price !== "all") {
        const price = prop.priceUSD;
        if (searchTrigger.price === "under-150") {
          return price < 150000;
        } else if (searchTrigger.price === "150-300") {
          return price >= 150000 && price <= 300000;
        } else if (searchTrigger.price === "300-600") {
          return price >= 300000 && price <= 600000;
        } else if (searchTrigger.price === "over-600") {
          return price > 600000;
        }
      }

      return true;
    });
  }, [selectedCategory, searchTrigger]);

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone) return;
    
    // Simulate API request
    setFormSubmitted(true);
    setTimeout(() => {
      setFormSubmitted(false);
      setFormData({ name: "", email: "", phone: "", message: "" });
      setActiveInquiryProperty(null);
    }, 4000);
  };

  const handleQuickInquiry = (property: Property) => {
    setActiveInquiryProperty(property);
    setFormData((prev) => ({
      ...prev,
      message: language === "en" 
        ? `I am interested in learning more about the property: "${property.title.en}". Please send details.`
        : `من علاقه‌مند به دریافت اطلاعات بیشتر درباره ملک «${property.title.fa}» هستم. لطفاً جزئیات را ارسال کنید.`
    }));
    // Scroll to contact section
    const contactSection = document.getElementById("contact");
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  // Format currencies beautifully
  const formatUSD = (val: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      maximumFractionDigits: 0
    }).format(val);
  };

  const formatAMD = (val: number) => {
    return new Intl.NumberFormat(language === "fa" ? "fa-IR" : "en-US", {
      maximumFractionDigits: 0
    }).format(val) + " ֏";
  };

  return (
    <div className={`min-h-screen ${language === "fa" ? "font-fa" : "font-en"}`} dir={dir}>
      
      {/* 1. STICKY GLASSMORPHIC NAVBAR */}
      <header className="sticky top-0 z-50 glass-header w-full transition-all duration-300">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          
          {/* Logo */}
          <a href="#" className="flex items-center gap-2.5 group">
            <div className="w-10 h-10 rounded-lg gold-bg-gradient flex items-center justify-center text-stone-950 font-bold shadow-md shadow-amber-500/10">
              <Building className="w-5.5 h-5.5" />
            </div>
            <div className="flex flex-col">
              <span className="font-semibold text-lg tracking-wider text-stone-900 dark:text-stone-100 title-font uppercase leading-tight group-hover:text-luxury-gold transition-colors duration-300">
                Arm
              </span>
              <span className="text-[10px] tracking-[0.2em] text-luxury-goldDark uppercase leading-none font-bold">
                Real Estate
              </span>
            </div>
          </a>

          {/* Navigation Links */}
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-stone-600 dark:text-stone-300">
            <a href="#" className="hover:text-luxury-gold hover-underline-gold smooth-hover">
              {t.navHome}
            </a>
            <a href="#properties" className="hover:text-luxury-gold hover-underline-gold smooth-hover">
              {t.navProperties}
            </a>
            <a href="#about" className="hover:text-luxury-gold hover-underline-gold smooth-hover">
              {t.navAbout}
            </a>
            <a href="#contact" className="hover:text-luxury-gold hover-underline-gold smooth-hover">
              {t.navContact}
            </a>
          </nav>

          {/* Language & Theme Switchers */}
          <div className="flex items-center gap-3">
            {/* Theme Toggle Button */}
            <button
              onClick={() => setTheme(theme === "light" ? "dark" : "light")}
              className="p-2.5 rounded-full border border-stone-200 dark:border-stone-850 hover:border-luxury-gold bg-stone-50 dark:bg-stone-900/50 hover:bg-stone-100 dark:hover:bg-stone-850 shadow-sm text-stone-600 dark:text-stone-300 smooth-hover"
              aria-label="Toggle Theme"
            >
              {theme === "light" ? (
                <Moon className="w-4 h-4 text-stone-600 dark:text-stone-300" />
              ) : (
                <Sun className="w-4 h-4 text-luxury-gold" />
              )}
            </button>

            {/* Language Switcher Button */}
            <button
              onClick={() => setLanguage(language === "en" ? "fa" : "en")}
              className="flex items-center gap-2 px-3 py-1.5 rounded-full border border-stone-200 dark:border-stone-855 hover:border-luxury-gold bg-stone-50 dark:bg-stone-900/50 hover:bg-stone-100 dark:hover:bg-stone-855 shadow-sm text-xs font-semibold text-stone-800 dark:text-stone-300 smooth-hover"
              aria-label="Toggle Language"
            >
              <Globe className="w-3.5 h-3.5 text-luxury-gold" />
              <span>{language === "en" ? "فارسی" : "English"}</span>
            </button>
            
            <a 
              href="#contact" 
              className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-xs tracking-wider uppercase font-semibold gold-bg-gradient hover:opacity-90 text-stone-950 rounded-full shadow-md smooth-hover"
            >
              {t.viewDetails}
            </a>
          </div>
        </div>
      </header>

      {/* 2. LUXURIOUS HERO SECTION */}
      <section className="relative min-h-[85vh] flex items-center justify-center py-20 px-6 overflow-hidden">
        {/* Background Image with Premium Dark Navy/Charcoal Overlay */}
        <div className="absolute inset-0 z-0 overflow-hidden transform scale-105">
          <Image
            src="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1920&q=80"
            alt="Arm Real Estate Yerevan Banner"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
        </div>
        <div className="absolute inset-0 z-10 bg-gradient-to-b from-stone-950/80 via-stone-950/65 to-stone-950/85" />

        {/* Hero Content */}
        <div className="max-w-5xl mx-auto text-center relative z-20 text-white flex flex-col items-center">
          
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="mb-4"
          >
            <span className="text-xs uppercase tracking-[0.3em] text-luxury-gold font-bold bg-amber-500/10 px-4 py-1.5 rounded-full border border-luxury-gold/30">
              Yerevan, Armenia
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-4xl sm:text-5xl md:text-6xl font-light tracking-wide text-stone-100 mb-6 leading-tight max-w-4xl"
          >
            {t.heroTitle}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-stone-300 text-sm sm:text-base md:text-lg font-light leading-relaxed max-w-2xl mb-12"
          >
            {t.heroSubtitle}
          </motion.p>

          {/* DYNAMIC SEARCH / FILTER BAR */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="w-full max-w-4xl"
          >
            <form onSubmit={handleSearch} className="glass-panel p-5 md:p-6 rounded-2xl md:rounded-full shadow-2xl flex flex-col md:flex-row items-center gap-4 text-stone-200">
              
              {/* Location Select */}
              <div className="w-full md:w-1/3 flex flex-col items-start px-2 border-b md:border-b-0 md:border-r border-stone-700 pb-3 md:pb-0">
                <span className="text-[10px] tracking-wider uppercase font-bold text-luxury-gold mb-1">
                  {t.filterLocation}
                </span>
                <div className="relative w-full flex items-center">
                  <MapPin className="w-4 h-4 text-stone-400 absolute left-0" />
                  <select
                    value={filterLocation}
                    onChange={(e) => setFilterLocation(e.target.value)}
                    className="w-full pl-6 pr-2 bg-transparent text-sm text-stone-100 font-medium focus:outline-none appearance-none cursor-pointer"
                  >
                    <option value="all" className="text-stone-900">{t.allDistricts}</option>
                    <option value="kentron" className="text-stone-900">{t.districtKentron}</option>
                    <option value="arabkir" className="text-stone-900">{t.districtArabkir}</option>
                    <option value="cascade" className="text-stone-900">{t.districtCascade}</option>
                    <option value="davtashen" className="text-stone-900">{t.districtDavtashen}</option>
                  </select>
                  <ChevronDown className="w-4 h-4 text-stone-400 pointer-events-none absolute right-0" />
                </div>
              </div>

              {/* Property Type Select */}
              <div className="w-full md:w-1/3 flex flex-col items-start px-2 border-b md:border-b-0 md:border-r border-stone-700 pb-3 md:pb-0">
                <span className="text-[10px] tracking-wider uppercase font-bold text-luxury-gold mb-1">
                  {t.filterType}
                </span>
                <div className="relative w-full flex items-center">
                  <Building className="w-4 h-4 text-stone-400 absolute left-0" />
                  <select
                    value={filterType}
                    onChange={(e) => setFilterType(e.target.value)}
                    className="w-full pl-6 pr-2 bg-transparent text-sm text-stone-100 font-medium focus:outline-none appearance-none cursor-pointer"
                  >
                    <option value="all" className="text-stone-900">{t.allTypes}</option>
                    <option value="apartment" className="text-stone-900">{t.typeApartment}</option>
                    <option value="villa" className="text-stone-900">{t.typeVilla}</option>
                    <option value="penthouse" className="text-stone-900">{t.typePenthouse}</option>
                  </select>
                  <ChevronDown className="w-4 h-4 text-stone-400 pointer-events-none absolute right-0" />
                </div>
              </div>

              {/* Price Range Select */}
              <div className="w-full md:w-1/3 flex flex-col items-start px-2 pb-3 md:pb-0">
                <span className="text-[10px] tracking-wider uppercase font-bold text-luxury-gold mb-1">
                  {t.filterPrice}
                </span>
                <div className="relative w-full flex items-center">
                  <span className="text-stone-400 text-sm absolute left-0">$</span>
                  <select
                    value={filterPrice}
                    onChange={(e) => setFilterPrice(e.target.value)}
                    className="w-full pl-6 pr-2 bg-transparent text-sm text-stone-100 font-medium focus:outline-none appearance-none cursor-pointer"
                  >
                    <option value="all" className="text-stone-900">{t.allPrices}</option>
                    <option value="under-150" className="text-stone-900">{t.priceUnder150}</option>
                    <option value="150-300" className="text-stone-900">{t.price150to300}</option>
                    <option value="300-600" className="text-stone-900">{t.price300to600}</option>
                    <option value="over-600" className="text-stone-900">{t.priceOver600}</option>
                  </select>
                  <ChevronDown className="w-4 h-4 text-stone-400 pointer-events-none absolute right-0" />
                </div>
              </div>

              {/* Search Button */}
              <button
                type="submit"
                className="w-full md:w-auto px-8 py-3.5 rounded-xl md:rounded-full gold-bg-gradient hover:opacity-90 text-stone-950 text-sm font-semibold tracking-wider transition-opacity shadow-lg flex items-center justify-center gap-2 min-w-[140px]"
              >
                {t.searchBtn.split(" ")[0]}
              </button>

            </form>
          </motion.div>
          
        </div>
      </section>

      {/* 3. CATEGORIES & FEATURED LISTINGS GRID */}
      <section id="properties" className="py-24 max-w-7xl mx-auto px-6">
        
        {/* Title */}
        <div className="text-center mb-16">
          <span className="text-xs uppercase tracking-[0.2em] text-luxury-goldDark font-bold mb-3 block">
            {t.navProperties}
          </span>
          <h2 className="text-3xl sm:text-4xl font-light text-stone-900 dark:text-stone-100 tracking-wide mb-4">
            {t.sectionTitle}
          </h2>
          <p className="text-stone-500 dark:text-stone-400 text-sm max-w-md mx-auto font-light leading-relaxed">
            {t.sectionSubtitle}
          </p>
        </div>

        {/* CATEGORY TABS */}
        <div className="flex justify-center mb-12">
          <div className="inline-flex flex-wrap items-center justify-center gap-1.5 p-1.5 bg-stone-100/70 dark:bg-stone-900/60 border border-stone-200/50 dark:border-stone-800/50 rounded-2xl">
            
            <button
              onClick={() => setSelectedCategory("all")}
              className={`px-5 py-2.5 rounded-xl text-xs uppercase tracking-wider font-semibold transition-all duration-300 ${
                selectedCategory === "all"
                  ? "bg-white dark:bg-stone-950 text-stone-950 dark:text-stone-100 shadow-sm border border-stone-200/40 dark:border-stone-850/40"
                  : "text-stone-500 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-100"
              }`}
            >
              {language === "fa" ? "همه املاک" : "All Properties"}
            </button>

            <button
              onClick={() => setSelectedCategory("buy")}
              className={`px-5 py-2.5 rounded-xl text-xs uppercase tracking-wider font-semibold transition-all duration-300 ${
                selectedCategory === "buy"
                  ? "bg-white dark:bg-stone-950 text-stone-950 dark:text-stone-100 shadow-sm border border-stone-200/40 dark:border-stone-855/40"
                  : "text-stone-500 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-100"
              }`}
            >
              {t.categoryBuy}
            </button>

            <button
              onClick={() => setSelectedCategory("rent")}
              className={`px-5 py-2.5 rounded-xl text-xs uppercase tracking-wider font-semibold transition-all duration-300 ${
                selectedCategory === "rent"
                  ? "bg-white dark:bg-stone-950 text-stone-950 dark:text-stone-100 shadow-sm border border-stone-200/40 dark:border-stone-855/40"
                  : "text-stone-500 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-100"
              }`}
            >
              {t.categoryRent}
            </button>

            <button
              onClick={() => setSelectedCategory("mortgage")}
              className={`px-5 py-2.5 rounded-xl text-xs uppercase tracking-wider font-semibold transition-all duration-300 ${
                selectedCategory === "mortgage"
                  ? "bg-white dark:bg-stone-950 text-stone-950 dark:text-stone-100 shadow-sm border border-stone-200/40 dark:border-stone-855/40"
                  : "text-stone-500 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-100"
              }`}
            >
              {t.categoryMortgage}
            </button>

            <button
              onClick={() => setSelectedCategory("sell")}
              className={`px-5 py-2.5 rounded-xl text-xs uppercase tracking-wider font-semibold transition-all duration-300 ${
                selectedCategory === "sell"
                  ? "bg-white dark:bg-stone-950 text-stone-950 dark:text-stone-100 shadow-sm border border-stone-200/40 dark:border-stone-855/40"
                  : "text-stone-500 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-100"
              }`}
            >
              {t.categorySell}
            </button>

          </div>
        </div>

        {/* Clear Search Indicator if filtered */}
        {(searchTrigger.location !== "all" || searchTrigger.type !== "all" || searchTrigger.price !== "all" || selectedCategory !== "all") && (
          <div className="flex justify-center mb-8">
            <button
              onClick={resetFilters}
              className="flex items-center gap-1.5 px-4 py-2 rounded-full bg-amber-500/10 hover:bg-amber-500/20 text-luxury-goldDark text-xs font-semibold tracking-wider uppercase transition-colors"
            >
              <span>{language === "en" ? "Clear Active Filters" : "پاک کردن همه فیلترها"}</span>
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        )}

        {/* PROPERTY LISTINGS GRID */}
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredProperties.length > 0 ? (
              filteredProperties.map((property) => {
                
                // Get corresponding localized labels
                const localizedType = t[`type${property.typeKey.charAt(0).toUpperCase() + property.typeKey.slice(1) as "Apartment" | "Villa" | "Penthouse"}`];
                const localizedDistrict = t[`district${property.locationKey.charAt(0).toUpperCase() + property.locationKey.slice(1) as "Kentron" | "Arabkir" | "Cascade" | "Davtashen"}`];
                const localizedBadge = t[`badge${property.categoryKey.charAt(0).toUpperCase() + property.categoryKey.slice(1) as "Buy" | "Rent" | "Mortgage" | "Sell"}`];

                return (
                  <motion.div
                    layout
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.5 }}
                    key={property.id}
                    className="group flex flex-col bg-white dark:bg-stone-900 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl border border-stone-200/60 dark:border-stone-800/60 smooth-hover"
                  >
                    
                    {/* Card Image Wrapper */}
                    <div className="relative aspect-[4/3] overflow-hidden bg-stone-100 dark:bg-stone-955">
                      
                      {/* Zooming Image */}
                      <Image 
                        src={property.image} 
                        alt={property.title[language]} 
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        className="object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
                      />

                      {/* Dark gradient shadow inside image */}
                      <div className="absolute inset-0 bg-gradient-to-t from-stone-950/40 via-transparent to-transparent opacity-60" />

                      {/* Category Badge */}
                      <div className="absolute top-4 left-4 z-10 flex gap-2">
                        <span className={`px-3.5 py-1.5 rounded-full text-[10px] tracking-wider uppercase font-bold text-stone-950 shadow-sm ${
                          property.categoryKey === "rent" ? "bg-stone-50 border border-stone-200" : "gold-bg-gradient"
                        }`}>
                          {localizedBadge}
                        </span>
                      </div>

                      {/* Type Badge */}
                      <div className="absolute top-4 right-4 z-10">
                        <span className="px-3 py-1.5 rounded-full text-[10px] tracking-wider uppercase font-bold text-white bg-stone-900/60 backdrop-blur-md border border-white/20">
                          {localizedType}
                        </span>
                      </div>

                    </div>

                    {/* Card Details */}
                    <div className="p-6 flex flex-col flex-grow">
                      
                      {/* Location */}
                      <div className="flex items-center gap-1.5 text-stone-400 dark:text-stone-500 text-xs mb-3">
                        <MapPin className="w-3.5 h-3.5 text-luxury-gold" />
                        <span>{localizedDistrict}</span>
                      </div>

                      {/* Title */}
                      <h3 className="text-xl font-normal text-stone-900 dark:text-stone-100 mb-2 leading-snug group-hover:text-luxury-gold dark:group-hover:text-luxury-gold smooth-hover">
                        {property.title[language]}
                      </h3>

                      {/* Description */}
                      <p className="text-stone-500 dark:text-stone-400 text-xs font-light leading-relaxed mb-6 line-clamp-2">
                        {property.description[language]}
                      </p>

                      {/* Features Badges */}
                      <div className="flex flex-wrap gap-1.5 mb-6">
                        {property.features[language].map((feat, idx) => (
                          <span key={idx} className="text-[10px] bg-stone-50 dark:bg-stone-950/40 text-stone-600 dark:text-stone-400 px-2.5 py-1 rounded-md border border-stone-200/50 dark:border-stone-850/50">
                            {feat}
                          </span>
                        ))}
                      </div>

                      {/* Specs (Beds, Baths, Sq.M) */}
                      <div className="flex items-center justify-between border-t border-stone-100 dark:border-stone-850 pt-5 mt-auto">
                        <div className="flex items-center gap-4 text-stone-500 dark:text-stone-400">
                          <div className="flex items-center gap-1">
                            <BedDouble className="w-4 h-4 text-stone-400 dark:text-stone-500" />
                            <span className="text-xs font-medium">{property.beds}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Bath className="w-4 h-4 text-stone-400 dark:text-stone-500" />
                            <span className="text-xs font-medium">{property.baths}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Maximize2 className="w-3.5 h-3.5 text-stone-400 dark:text-stone-500" />
                            <span className="text-xs font-medium">{property.sqm} {t.sqmLabel}</span>
                          </div>
                        </div>
                      </div>

                      {/* Price & Call To Action */}
                      <div className="flex items-end justify-between mt-5 pt-3 border-t border-stone-100 dark:border-stone-850">
                        <div>
                          <p className="text-lg font-bold text-stone-900 dark:text-stone-100 leading-none">
                            {formatUSD(property.priceUSD)}
                            {property.categoryKey === "rent" && (
                              <span className="text-xs text-stone-400 dark:text-stone-500 font-normal"> /mo</span>
                            )}
                          </p>
                          <p className="text-[10px] text-stone-400 dark:text-stone-500 mt-1 leading-none">
                            {formatAMD(property.priceAMD)}
                          </p>
                        </div>
                        
                        <button
                          onClick={() => handleQuickInquiry(property)}
                          className="flex items-center justify-center w-9 h-9 rounded-full bg-stone-100 dark:bg-stone-800 group-hover:bg-luxury-gold text-stone-700 dark:text-stone-300 group-hover:text-stone-950 dark:group-hover:text-stone-950 smooth-hover"
                          aria-label={t.viewDetails}
                        >
                          {dir === "ltr" ? (
                            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                          ) : (
                            <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
                          )}
                        </button>
                      </div>

                    </div>

                  </motion.div>
                );
              })
            ) : (
              <motion.div 
                layout
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="col-span-full py-16 text-center text-stone-500 border border-dashed border-stone-200 rounded-2xl bg-stone-50/50"
              >
                <Building className="w-12 h-12 text-stone-300 mx-auto mb-4" />
                <p className="text-sm max-w-md mx-auto leading-relaxed">{t.noProperties}</p>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

      </section>

      {/* 4. ABOUT & DETAILED CTA FORM SECTION */}
      <section id="about" className="relative navy-gold-gradient py-24 text-white overflow-hidden">
        
        {/* Backdrop visual detail */}
        <div className="absolute right-0 top-0 w-96 h-96 bg-amber-500/5 rounded-full filter blur-[100px] pointer-events-none" />
        <div className="absolute left-0 bottom-0 w-96 h-96 bg-blue-500/5 rounded-full filter blur-[100px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* About Copy */}
          <div className="lg:col-span-6 flex flex-col items-start">
            <span className="text-xs uppercase tracking-[0.2em] text-luxury-gold font-bold mb-4 bg-amber-500/10 px-3.5 py-1 rounded-full border border-luxury-gold/20">
              {t.navAbout}
            </span>
            
            <h2 className="text-3xl sm:text-4xl font-light text-stone-100 mb-6 tracking-wide leading-tight">
              {t.ctaTitle}
            </h2>
            
            <p className="text-stone-300 text-sm sm:text-base font-light leading-relaxed mb-8">
              {t.ctaText}
            </p>

            <div className="w-full border-t border-stone-800 pt-8 mt-4 flex flex-col gap-6">
              
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-stone-900 border border-stone-800 flex items-center justify-center text-luxury-gold shrink-0">
                  <Phone className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-[10px] text-stone-500 uppercase tracking-wider font-bold">
                    {t.contactAdvisor.split(":")[0]}
                  </p>
                  <a href="tel:+37499000000" className="text-sm font-semibold hover:text-luxury-gold transition-colors tracking-wide">
                    +374 (99) 00-00-00
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-stone-900 border border-stone-800 flex items-center justify-center text-luxury-gold shrink-0">
                  <Mail className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-[10px] text-stone-500 uppercase tracking-wider font-bold">
                    Email
                  </p>
                  <a href="mailto:info@armrealestate.am" className="text-sm font-semibold hover:text-luxury-gold transition-colors">
                    info@armrealestate.am
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-stone-900 border border-stone-800 flex items-center justify-center text-luxury-gold shrink-0">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-[10px] text-stone-500 uppercase tracking-wider font-bold">
                    Yerevan Address
                  </p>
                  <span className="text-sm font-light text-stone-300">
                    18 Abovyan Street, Kentron, Yerevan
                  </span>
                </div>
              </div>

            </div>

          </div>

          {/* Interactive Inquire Form */}
          <div id="contact" className="lg:col-span-6">
            <div className="glass-card p-8 rounded-2xl border border-white/10 shadow-2xl relative">
              
              {/* Optional Active Property Inquire Banner */}
              {activeInquiryProperty && (
                <div className="mb-6 bg-amber-500/10 border border-luxury-gold/30 rounded-xl p-3.5 flex items-center justify-between text-stone-900">
                  <div>
                    <span className="text-[9px] uppercase tracking-wider font-bold text-luxury-goldDark block">
                      {language === "en" ? "Inquiring about:" : "ثبت درخواست برای:"}
                    </span>
                    <span className="text-xs font-semibold text-stone-800">
                      {activeInquiryProperty.title[language]} ({formatUSD(activeInquiryProperty.priceUSD)})
                    </span>
                  </div>
                  <button 
                    onClick={() => setActiveInquiryProperty(null)}
                    className="text-stone-400 hover:text-stone-900 p-1.5"
                    aria-label="Remove filter"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              )}

              <h3 className="text-xl font-normal text-stone-900 dark:text-stone-100 mb-6 text-center lg:text-left">
                {t.formTitle}
              </h3>

              <form onSubmit={handleFormSubmit} className="flex flex-col gap-5">
                
                {/* Full Name */}
                <div className="flex flex-col">
                  <label htmlFor="name" className="text-[10px] uppercase font-bold text-stone-500 dark:text-stone-400 mb-1.5">
                    {t.formName} *
                  </label>
                  <input
                    type="text"
                    id="name"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-3 bg-stone-50 dark:bg-stone-900 text-stone-900 dark:text-stone-100 text-sm border border-stone-200 dark:border-stone-800 rounded-lg focus:outline-none focus:border-luxury-gold dark:focus:border-luxury-gold smooth-hover"
                    placeholder="John Doe"
                  />
                </div>

                {/* Contact Coordinates */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  
                  {/* Email */}
                  <div className="flex flex-col">
                    <label htmlFor="email" className="text-[10px] uppercase font-bold text-stone-500 dark:text-stone-400 mb-1.5">
                      {t.formEmail}
                    </label>
                    <input
                      type="email"
                      id="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-3 bg-stone-50 dark:bg-stone-900 text-stone-900 dark:text-stone-100 text-sm border border-stone-200 dark:border-stone-800 rounded-lg focus:outline-none focus:border-luxury-gold dark:focus:border-luxury-gold smooth-hover"
                      placeholder="john@example.com"
                    />
                  </div>

                  {/* Phone */}
                  <div className="flex flex-col">
                    <label htmlFor="phone" className="text-[10px] uppercase font-bold text-stone-500 dark:text-stone-400 mb-1.5">
                      {t.formPhone} *
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-4 py-3 bg-stone-50 dark:bg-stone-900 text-stone-900 dark:text-stone-100 text-sm border border-stone-200 dark:border-stone-800 rounded-lg focus:outline-none focus:border-luxury-gold dark:focus:border-luxury-gold smooth-hover"
                      placeholder="+374 (__) ___-___"
                    />
                  </div>

                </div>

                {/* Message */}
                <div className="flex flex-col">
                  <label htmlFor="message" className="text-[10px] uppercase font-bold text-stone-500 dark:text-stone-400 mb-1.5">
                    {t.formMessage}
                  </label>
                  <textarea
                    id="message"
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-3 bg-stone-50 dark:bg-stone-900 text-stone-900 dark:text-stone-100 text-sm border border-stone-200 dark:border-stone-800 rounded-lg focus:outline-none focus:border-luxury-gold dark:focus:border-luxury-gold smooth-hover resize-none"
                    placeholder={language === "en" ? "Looking for a 2-bed penthouse near the Cascade..." : "به دنبال خانه‌ای دوخوابه در نزدیکی کاسکاد..."}
                  />
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  disabled={formSubmitted}
                  className="w-full py-3.5 mt-2 rounded-lg font-semibold tracking-wider text-xs uppercase gold-bg-gradient text-stone-950 hover:opacity-95 shadow-md flex items-center justify-center gap-2 smooth-hover disabled:opacity-50"
                >
                  <span>{t.formSubmit}</span>
                  <Send className="w-3.5 h-3.5" />
                </button>

              </form>

              {/* Form Success Popup */}
              <AnimatePresence>
                {formSubmitted && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="absolute inset-0 bg-white/95 dark:bg-stone-900/95 rounded-2xl flex flex-col items-center justify-center p-6 text-center z-10"
                  >
                    <div className="w-14 h-14 rounded-full bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-100 dark:border-emerald-900/30 flex items-center justify-center text-emerald-600 dark:text-emerald-400 mb-4 shadow-sm shadow-emerald-500/10">
                      <Check className="w-6 h-6" />
                    </div>
                    <h4 className="text-lg font-semibold text-stone-900 dark:text-stone-100 mb-2">
                      {language === "en" ? "Inquiry Received" : "درخواست شما ثبت شد"}
                    </h4>
                    <p className="text-xs text-stone-500 dark:text-stone-400 max-w-xs leading-relaxed">
                      {t.formSuccess}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>

            </div>
          </div>

        </div>
      </section>

      {/* 5. PREMIUM SOCIAL & CONTACT FOOTER */}
      <footer className="bg-stone-950 text-stone-400 py-16 border-t border-stone-900">
        <div className="max-w-7xl mx-auto px-6 flex flex-col items-center">
          
          {/* Logo */}
          <div className="flex items-center gap-2 mb-8">
            <div className="w-8 h-8 rounded-lg gold-bg-gradient flex items-center justify-center text-stone-950 font-bold">
              <Building className="w-4.5 h-4.5" />
            </div>
            <div className="flex flex-col text-left">
              <span className="font-semibold text-base tracking-wider text-white title-font uppercase leading-none">
                Arm
              </span>
              <span className="text-[8px] tracking-[0.2em] text-luxury-gold leading-none font-bold uppercase mt-1">
                Real Estate
              </span>
            </div>
          </div>

          {/* Social and Communication Channels */}
          <div className="flex flex-col sm:flex-row items-center gap-4 mb-10 w-full max-w-lg justify-center">
            
            {/* Telegram Channel Link */}
            <a
              href="https://t.me/ArmRealEstateLLC"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 border border-stone-800 hover:border-luxury-gold/50 rounded-xl bg-stone-900/40 text-stone-100 text-xs font-semibold tracking-wider hover:text-white smooth-hover"
            >
              {/* Simple Send/Telegram icon */}
              <Send className="w-4 h-4 text-sky-400" />
              <span>{t.telegramBtn}</span>
            </a>

            {/* Instagram Profile Link */}
            <a
              href="https://www.instagram.com/arm_real_estate_?igsh=MXN"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 border border-stone-800 hover:border-luxury-gold/50 rounded-xl bg-stone-900/40 text-stone-100 text-xs font-semibold tracking-wider hover:text-white smooth-hover"
            >
              <svg className="w-4 h-4 text-pink-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
              </svg>
              <span>{t.instagramBtn}</span>
            </a>

          </div>

          {/* Bottom Divider */}
          <div className="w-full border-t border-stone-900 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-stone-500 max-w-5xl">
            <span>{t.footerOffice}</span>
            <span>&copy; {new Date().getFullYear()} {t.footerRights}</span>
          </div>

        </div>
      </footer>

      {/* 6. FLOATING SOCIAL LINKS */}
      <div className={`fixed bottom-6 ${dir === "ltr" ? "right-6" : "left-6"} z-40 flex flex-col gap-3.5`}>
        
        {/* Telegram Button */}
        <motion.a
          href="https://t.me/ArmRealEstateLLC"
          target="_blank"
          rel="noopener noreferrer"
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: "spring", stiffness: 260, damping: 20, delay: 0.8 }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          className="group relative w-12 h-12 rounded-full bg-stone-900 dark:bg-stone-800 border border-luxury-gold/30 dark:border-luxury-gold/40 flex items-center justify-center text-luxury-gold shadow-lg hover:shadow-sky-500/20 hover:bg-[#0088cc] hover:text-white dark:hover:bg-[#0088cc] smooth-hover"
          title={t.telegramBtn}
        >
          <Send className="w-5 h-5 transform -translate-x-0.5 translate-y-0.5 group-hover:text-white smooth-hover" />
          
          {/* Tooltip */}
          <span className={`absolute top-1/2 -translate-y-1/2 ${dir === "ltr" ? "right-14" : "left-14"} whitespace-nowrap bg-stone-950/85 text-stone-100 text-[10px] uppercase font-bold tracking-wider px-3 py-1.5 rounded-md border border-stone-800/80 shadow-md opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none`}>
            {language === "en" ? "Telegram Channel" : "کانال تلگرام"}
          </span>
        </motion.a>

        {/* Instagram Button */}
        <motion.a
          href="https://www.instagram.com/arm_real_estate_?igsh=MXN"
          target="_blank"
          rel="noopener noreferrer"
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: "spring", stiffness: 260, damping: 20, delay: 1 }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          className="group relative w-12 h-12 rounded-full bg-stone-900 dark:bg-stone-800 border border-luxury-gold/30 dark:border-luxury-gold/40 flex items-center justify-center text-luxury-gold shadow-lg hover:shadow-pink-500/20 hover:bg-gradient-to-tr hover:from-amber-500 hover:via-pink-500 hover:to-purple-600 hover:text-white dark:hover:from-amber-500 dark:hover:via-pink-500 dark:hover:to-purple-600 smooth-hover"
          title={t.instagramBtn}
        >
          <svg className="w-5 h-5 group-hover:text-white smooth-hover" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
            <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
            <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
          </svg>
          
          {/* Tooltip */}
          <span className={`absolute top-1/2 -translate-y-1/2 ${dir === "ltr" ? "right-14" : "left-14"} whitespace-nowrap bg-stone-950/85 text-stone-100 text-[10px] uppercase font-bold tracking-wider px-3 py-1.5 rounded-md border border-stone-800/80 shadow-md opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none`}>
            {language === "en" ? "Instagram Page" : "صفحه اینستاگرام"}
          </span>
        </motion.a>

      </div>

    </div>
  );
}
