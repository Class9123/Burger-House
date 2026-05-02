import React, {
  useState,
  useEffect
} from 'react';
import {
  motion,
  useScroll,
  useSpring
} from 'motion/react';
import {
  ShoppingBag,
  ChevronDown,
  Phone,
  MapPin
} from 'lucide-react';
import {
  CartProvider,
  useCart
} from './CartContext';
import {
  MenuItemCard
} from './components/MenuItemCard';
import {
  CartDrawer
} from './components/CartDrawer';
import {
  GallerySection
} from './components/GallerySection';
import {
  APP_DATA
} from './data';

function AppContent() {
  const {
    totalItems,
    totalPrice
  } = useCart();
  const [isCartOpen,
    setIsCartOpen] = useState(false);
  const [activeCategory,
    setActiveCategory] = useState(APP_DATA.menu[0].id);

  const {
    scrollYProgress
  } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  // Handle category highlighting on scroll
  useEffect(() => {
    const handleScroll = () => {
      const sections = APP_DATA.menu.map(cat => document.getElementById(cat.id));
      const scrollPosition = window.scrollY + 100;

      for (let i = sections.length - 1; i >= 0; i--) {
        const section = sections[i];
        if (section && section.offsetTop <= scrollPosition) {
          setActiveCategory(APP_DATA.menu[i].id);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  },
    []);

  const scrollToCategory = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      window.scrollTo({
        top: element.offsetTop - 80,
        behavior: 'smooth'
      });
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-primary z-[70] origin-left"
        style={ { scaleX }}
        />

      {/* Hero Section */}
      <header className="relative h-[40vh] md:h-[50vh] overflow-hidden">
        <img
        src={APP_DATA.restaurant.heroImage}
        alt={APP_DATA.restaurant.name}
        className="absolute inset-0 w-full h-full object-cover scale-110"
        referrerPolicy="no-referrer"
        />
      <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/20 to-transparent" />

      <div className="absolute bottom-0 left-0 right-0 p-6 text-white pb-10">
        <motion.div
          initial={ { opacity: 0, y: 20 }}
          animate={ { opacity: 1, y: 0 }}
          transition={ { delay: 0.2 }}
          >
          <h1 className="text-4xl md:text-6xl font-display font-bold mb-2">
            {APP_DATA.restaurant.name}
          </h1>
          <div className="flex flex-wrap gap-4 text-sm font-medium opacity-90">
            <a
              href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                `${APP_DATA.restaurant.geoLocation}`
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 hover:text-primary transition-colors"
              >
              <MapPin size={14} /> {APP_DATA.restaurant.address}
            </a>
            <a
              href={`tel:${APP_DATA.restaurant.phoneForDialing}`}
              className="flex items-center gap-1.5 hover:text-primary transition-colors"
              >
              <Phone size={14} /> {APP_DATA.restaurant.phone}
            </a>
          </div>
        </motion.div>
      </div>
    </header>

    {/* Sticky Categories */}
    <nav className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-neutral-100 overflow-x-auto no-scrollbar scroll-smooth">
      <div className="flex px-4 gap-3 py-4 min-w-max">
        {APP_DATA.menu.map((cat) => (
          <button
            key={cat.id}
            onClick={() => scrollToCategory(cat.id)}
            className={`px-6 py-2.5 rounded-full text-[13px] font-black uppercase tracking-wider transition-all active:scale-95 ${
            activeCategory === cat.id
            ? 'bg-primary text-white shadow-xl shadow-primary/30': 'bg-neutral-100 text-neutral-400'
            }`}
            >
            {cat.name}
          </button>
        ))}
      </div>
    </nav>

    {/* Menu Sections */}
    <main className="flex-grow max-w-2xl mx-auto w-full px-4 py-8 space-y-16">
      {APP_DATA.menu.map((category) => (
        <section key={category.id} id={category.id} className="scroll-mt-28">
          <div className="flex flex-col mb-8 text-center">
            <h2 className="text-3xl font-display font-black text-neutral-900 mb-2">
              {category.name}
            </h2>
            <div className="w-12 h-1.5 bg-primary rounded-full mx-auto" />
          </div>
          <div className="space-y-4">
            {category.items.map((item) => (
              <MenuItemCard key={item.id} item={item} />
            ))}
          </div>
        </section>
      ))}
    </main>

    {/* Media Section */}
    <div className="mt-12">
      <GallerySection />
    </div>

    {/* Footer */}
    <footer className="bg-neutral-900 text-white py-16 px-10 text-center">
      <h3 className="text-2xl font-display font-bold mb-4">{APP_DATA.restaurant.name}</h3>
      <p className="text-neutral-400 text-sm mb-10 leading-relaxed max-w-xs mx-auto">
        {APP_DATA.restaurant.address}
      </p>
      <div className="flex justify-center gap-8 opacity-40 text-[10px] uppercase font-black tracking-[0.2em]">
        <span>Traditional</span>
        <span>Authentic</span>
        <span>Local</span>
      </div>
    </footer>

    {/* Fixed Cart Footer */}
    <div className="fixed bottom-0 left-0 right-0 p-5 z-50 pointer-events-none">
      <div className="max-w-2xl mx-auto">
        <motion.button
          initial={ { y: 100 }}
          animate={ { y: 0 }}
          whileTap={ { scale: 0.96 }}
          onClick={() => setIsCartOpen(true)}
          className={`pointer-events-auto h-16 w-full rounded-[24px] shadow-[0_20px_50px_rgba(0,0,0,0.3)] flex items-center justify-between px-7 transition-all ring-4 ring-neutral-900/5 ${
          totalItems > 0 ? 'bg-neutral-900 text-white': 'bg-neutral-100 text-neutral-400'
          }`}
          >
          <div className="flex items-center gap-4">
            <div className="relative">
              <ShoppingBag size={24} strokeWidth={2.5} />
              {totalItems > 0 && (
                <motion.span
                  initial={ { scale: 0 }}
                  animate={ { scale: 1 }}
                  className="absolute -top-3 -right-3 bg-primary text-white text-[11px] w-6 h-6 flex items-center justify-center rounded-full font-black shadow-lg"
                  >
                  {totalItems}
                </motion.span>
              )}
            </div>
            <span className="font-black text-sm uppercase tracking-widest">View Order</span>
          </div>
          {totalItems > 0 && (
            <div className="flex items-center gap-3">
              <div className="h-6 w-px bg-white/20" />
              <span className="text-xl font-display font-bold text-primary">Rs. {totalPrice}</span>
              <ChevronDown size={22} className="opacity-40" strokeWidth={3} />
            </div>
          )}
        </motion.button>
      </div>
    </div>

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