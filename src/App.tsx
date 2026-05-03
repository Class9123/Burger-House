import React, { useState, useRef, useEffect, useMemo } from "react";
import { motion, AnimatePresence, useScroll, useSpring } from "framer-motion";
import {
  ShoppingBag,
  ChevronDown,
  Phone,
  MapPin,
  Search,
  ChevronRight,
  X,
  UtensilsCrossed,
  Tag,
  Clock
} from "lucide-react";
import { CartProvider, useCart } from "./CartContext";
import { MenuItemCard } from "./components/MenuItemCard";
import { CartDrawer } from "./components/CartDrawer";
import { GallerySection } from "./components/GallerySection";
import { APP_DATA } from "./data";

function AppContent() {
  const { totalItems, totalPrice } = useCart();
  const [isCartOpen, setIsCartOpen] = useState(false);

  // --- Search & Performance State ---
  const [inputValue, setInputValue] = useState(""); // Immediate UI updates
  const [debouncedQuery, setDebouncedQuery] = useState(""); // Logic updates
  const [showDropdown, setShowDropdown] = useState(false);
  const searchContainerRef = useRef(null);

  // Scroll Progress Bar Logic
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  // 1. Debounce Logic: Prevents heavy filtering logic on every keystroke
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedQuery(inputValue);
    }, 200);
    return () => clearTimeout(timer);
  }, [inputValue]);

  // 2. Optimized Search Logic: Memoized to scale with large menus
  const searchResults = useMemo(() => {
    const query = debouncedQuery.toLowerCase().trim();
    if (!query) return { categories: [], items: [] };

    const matchedCategories = [];
    const matchedItems = [];

    APP_DATA.menu.forEach(category => {
      // Category Match
      if (category.name.toLowerCase().includes(query)) {
        matchedCategories.push(category);
      }
      // Item Match
      category.items.forEach(item => {
        if (
          item.name.toLowerCase().includes(query) ||
          item.description?.toLowerCase().includes(query)
        ) {
          matchedItems.push({ ...item, categoryName: category.name });
        }
      });
    });

    return { categories: matchedCategories, items: matchedItems };
  }, [debouncedQuery]);

  // 3. Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = e => {
      if (
        searchContainerRef.current &&
        !searchContainerRef.current.contains(e.target)
      ) {
        setShowDropdown(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // 4. Smooth Navigation Logic
  const scrollToElement = id => {
    const element = document.getElementById(id);
    if (element) {
      // Adjusted offset for the sticky search bar height
      const offset = 100;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });

      setShowDropdown(false);
      document.activeElement?.blur();
    }
  };

  return (
    <div className="min-h-screen bg-white selection:bg-primary/20">
      {/* Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-primary z-[100] origin-left"
        style={{ scaleX }}
      />

      {/* Hero Section */}
      <header className="relative h-[40vh] md:h-[50vh] overflow-hidden">
        <img
          src={APP_DATA.restaurant.heroImage}
          alt={APP_DATA.restaurant.name}
          className="absolute inset-0 w-full h-full object-cover scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />

        <div className="absolute bottom-0 left-0 right-0 p-6 md:p-12 text-white pb-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <h4 className="text-2xl font-display font-bold mb-2">
              {APP_DATA.restaurant.name}
            </h4>
            <div className="flex flex-wrap gap-2 text-sm font-medium opacity-90">
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(APP_DATA.restaurant.address)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:text-primary transition-colors bg-white/10 backdrop-blur-md px-3 py-1 rounded-full"
              >
                <MapPin size={14} /> {APP_DATA.restaurant.address}
              </a>
              <a
                href={`tel:${APP_DATA.restaurant.phoneForDialing}`}
                className="flex items-center gap-2 hover:text-primary transition-colors bg-white/10 backdrop-blur-md px-3 py-1 rounded-full"
              >
                <Phone size={14} /> {APP_DATA.restaurant.phone}
              </a>
            </div>
          </motion.div>
        </div>
      </header>

      {/* Modern Sticky Search Header */}
      <div className="sticky top-0 z-50 bg-white/80 backdrop-blur-xl border-b border-neutral-100 shadow-sm">
        <div
          className="max-w-2xl mx-auto px-4 py-4 relative"
          ref={searchContainerRef}
        >
          <div className="relative group">
            <div
              className={`absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none transition-colors ${inputValue ? "text-primary" : "text-neutral-400"}`}
            >
              <Search size={20} strokeWidth={2.5} />
            </div>

            <input
              type="text"
              placeholder="Search for dishes, categories, or flavors..."
              value={inputValue}
              onChange={e => {
                setInputValue(e.target.value);
                setShowDropdown(true);
              }}
              onFocus={() => setShowDropdown(true)}
              className="w-full bg-neutral-100/80 border-2 border-transparent focus:border-primary/10 focus:bg-white rounded-2xl py-4 pl-12 pr-12 text-[16px] font-semibold text-neutral-900 placeholder:text-neutral-400 outline-none transition-all shadow-inner"
            />

            <AnimatePresence>
              {inputValue && (
                <motion.button
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  onClick={() => {
                    setInputValue("");
                    setDebouncedQuery("");
                  }}
                  className="absolute inset-y-0 right-0 pr-4 flex items-center text-neutral-400 hover:text-neutral-600"
                >
                  <X size={20} strokeWidth={3} />
                </motion.button>
              )}
            </AnimatePresence>
          </div>

          {/* Animated Results Dropdown */}
          <AnimatePresence>
            {showDropdown && inputValue.trim() !== "" && (
              <motion.div
                initial={{ opacity: 0, y: 12, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 12, scale: 0.98 }}
                transition={{ type: "spring", damping: 25, stiffness: 350 }}
                className="absolute top-full left-4 right-4 mt-3 bg-white rounded-[28px] shadow-[0_30px_70px_-10px_rgba(0,0,0,0.2)] border border-neutral-100 max-h-[65vh] overflow-hidden flex flex-col z-[60]"
              >
                <div className="overflow-y-auto p-3 scrollbar-hide">
                  {searchResults.categories.length === 0 &&
                  searchResults.items.length === 0 ? (
                    <div className="p-12 text-center">
                      <div className="w-16 h-16 bg-neutral-50 rounded-full flex items-center justify-center mx-auto mb-4">
                        <Search className="text-neutral-300" size={28} />
                      </div>
                      <p className="text-base font-bold text-neutral-900">
                        No matches found
                      </p>
                      <p className="text-sm text-neutral-500 mt-1">
                        Try a different keyword or dish name
                      </p>
                    </div>
                  ) : (
                    <div className="space-y-2">
                      {/* Categories Results */}
                      {searchResults.categories.length > 0 && (
                        <div className="mb-4">
                          <h4 className="text-[11px] font-black uppercase tracking-[0.2em] text-neutral-400 mb-2 px-4 pt-2 flex items-center gap-2">
                            <Tag size={12} /> Categories
                          </h4>
                          {searchResults.categories.map(cat => (
                            <button
                              key={`search-cat-${cat.id}`}
                              onClick={() => scrollToElement(cat.id)}
                              className="w-full flex items-center gap-4 p-4 hover:bg-primary/5 rounded-2xl transition-all group text-left"
                            >
                              <div className="w-10 h-10 bg-neutral-50 group-hover:bg-white rounded-xl flex items-center justify-center transition-colors shadow-sm border border-neutral-100">
                                <Tag
                                  size={18}
                                  className="text-neutral-500 group-hover:text-primary"
                                />
                              </div>
                              <span className="flex-grow font-display font-bold text-neutral-900 text-lg">
                                {cat.name}
                              </span>
                              <ChevronRight
                                size={18}
                                className="text-neutral-300 opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all"
                              />
                            </button>
                          ))}
                        </div>
                      )}

                      {/* Items Results */}
                      {searchResults.items.length > 0 && (
                        <div>
                          <h4 className="text-[11px] font-black uppercase tracking-[0.2em] text-neutral-400 mb-2 px-4 pt-2 flex items-center gap-2">
                            <UtensilsCrossed size={12} /> Featured Dishes
                          </h4>
                          {searchResults.items.map(item => (
                            <button
                              key={`search-item-${item.id}`}
                              onClick={() => scrollToElement(`item-${item.id}`)}
                              className="w-full flex items-center gap-4 p-4 hover:bg-primary/5 rounded-2xl transition-all group text-left"
                            >
                              <div className="w-10 h-10 bg-neutral-50 group-hover:bg-white rounded-xl flex items-center justify-center transition-colors shadow-sm border border-neutral-100">
                                <UtensilsCrossed
                                  size={18}
                                  className="text-neutral-500 group-hover:text-primary"
                                />
                              </div>
                              <div className="flex-grow min-w-0">
                                <span className="font-bold text-neutral-900 block text-[15px] truncate">
                                  {item.name}
                                </span>
                                <span className="text-[12px] text-neutral-400 block font-medium">
                                  in {item.categoryName}
                                </span>
                              </div>
                              <ChevronRight
                                size={18}
                                className="text-neutral-300 opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all"
                              />
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Main Menu Feed */}
      <main className="max-w-2xl mx-auto w-full px-4 py-12 space-y-20">
        {APP_DATA.menu.map(category => (
          <section key={category.id} id={category.id} className="scroll-mt-32">
            <div className="flex flex-col mb-10 text-center">
              <h2 className="text-4xl font-display font-black text-neutral-900 mb-3 tracking-tight">
                {category.name}
              </h2>
              <div className="w-16 h-1.5 bg-primary rounded-full mx-auto" />
            </div>
            <div className="space-y-6">
              {category.items.map(item => (
                <div
                  key={item.id}
                  id={`item-${item.id}`}
                  className="scroll-mt-32 transition-all"
                >
                  <MenuItemCard item={item} />
                </div>
              ))}
            </div>
          </section>
        ))}
      </main>

      {/* Gallery Section */}
      <div className="mt-20">
        <GallerySection />
      </div>

      {/* Footer */}
      <footer className="bg-neutral-950 text-white py-24 px-10 text-center mb-24">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <h3 className="text-3xl font-display font-bold mb-6 tracking-tight">
            {APP_DATA.restaurant.name}
          </h3>
          <p className="text-neutral-500 text-base mb-12 leading-relaxed max-w-sm mx-auto">
            {APP_DATA.restaurant.address}
          </p>
          <div className="flex justify-center items-center gap-8 opacity-30 text-[11px] uppercase font-black tracking-[0.3em]">
            <span>Est. 2024</span>
            <div className="w-1.5 h-1.5 bg-white rounded-full" />
            <span>Authentic Recipes</span>
          </div>
        </motion.div>
      </footer>

      {/* Fixed Bottom Cart Button */}
      <div className="fixed bottom-0 left-0 right-0 p-6 z-[80] pointer-events-none">
        <div className="max-w-2xl mx-auto">
          <motion.button
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => setIsCartOpen(true)}
            className={`pointer-events-auto h-18 w-full rounded-[28px] shadow-[0_25px_60px_rgba(0,0,0,0.4)] flex items-center justify-between px-8 transition-all ring-8 ring-black/5 py-4 ${
              totalItems > 0
                ? "bg-neutral-900 text-white"
                : "bg-neutral-100 text-neutral-400"
            }`}
          >
            <div className="flex items-center gap-5">
              <div className="relative">
                <ShoppingBag size={26} strokeWidth={2.5} />
                <AnimatePresence>
                  {totalItems > 0 && (
                    <motion.span
                      initial={{ scale: 0, rotate: -45 }}
                      animate={{ scale: 1, rotate: 0 }}
                      exit={{ scale: 0 }}
                      className="absolute -top-3 -right-3 bg-primary text-white text-[12px] w-7 h-7 flex items-center justify-center rounded-full font-black shadow-lg border-2 border-neutral-900"
                    >
                      {totalItems}
                    </motion.span>
                  )}
                </AnimatePresence>
              </div>
              <span className="font-black text-sm uppercase tracking-[0.15em]">
                {totalItems > 0 ? "Review Order" : "Cart is Empty"}
              </span>
            </div>
            {totalItems > 0 && (
              <div className="flex items-center gap-2">
                <div className="h-3 bg-white/10" />
                <span className=" font-display font-bold text-primary">
                  Rs. {totalPrice}
                </span>
                <ChevronDown size={24} className="opacity-40" strokeWidth={3} />
              </div>
            )}
          </motion.button>
        </div>
      </div>

      {/* Side Components */}
      <CartDrawer isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
    </div>
  );
}

export default function App() {
  return (
    <CartProvider>
      <AppContent />
    </CartProvider>
  );
}
