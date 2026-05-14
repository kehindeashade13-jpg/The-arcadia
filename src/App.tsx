/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { Search, ShoppingBag, Menu, MapPin, Clock, Calendar, ChevronRight, Instagram, Facebook, Twitter, Mail } from "lucide-react";
import { useState, useEffect } from "react";

// --- Types ---
interface Store {
  id: string;
  name: string;
  category: "Fashion" | "Dining" | "Beauty" | "Lifestyle";
  image: string;
}

// --- Mock Data ---
const STORES: Store[] = [
  { id: "1", name: "Lumière Couture", category: "Fashion", image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=2670&auto=format&fit=crop" },
  { id: "2", name: "Aethelgard Gastronomy", category: "Dining", image: "https://images.unsplash.com/photo-1550966842-2849a220276c?q=80&w=2670&auto=format&fit=crop" },
  { id: "3", name: "Velvet & Vine", category: "Lifestyle", image: "https://images.unsplash.com/photo-1541604193435-225878996ac3?q=80&w=2670&auto=format&fit=crop" },
  { id: "4", name: "Azure Beauty", category: "Beauty", image: "https://images.unsplash.com/photo-1522338242992-e1a54906a8da?q=80&w=2670&auto=format&fit=crop" },
  { id: "5", name: "Ethereal Timepieces", category: "Fashion", image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=2670&auto=format&fit=crop" },
  { id: "6", name: "Saffron & Sage", category: "Dining", image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=2670&auto=format&fit=crop" },
];

const PROMOTIONS = [
  { id: "p1", title: "Global Fashion Week", date: "June 15-22", image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=2670&auto=format&fit=crop" },
  { id: "p2", title: "Summer Gastronomy Fest", date: "All July", image: "https://images.unsplash.com/photo-1504754524776-8f4f37790ca0?q=80&w=2670&auto=format&fit=crop" },
  { id: "p3", title: "Exclusive Members Preview", date: "Every Friday", image: "https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?q=80&w=2670&auto=format&fit=crop" },
];

// --- Components ---

const Navbar = () => (
  <nav className="fixed top-0 left-0 w-full z-50 bg-ivory/80 backdrop-blur-md border-b border-charcoal/5 px-6 py-4 flex items-center justify-between">
    <div className="flex items-center gap-8">
      <div className="flex flex-col">
        <span className="text-2xl font-serif tracking-widest uppercase">The Arcadia</span>
        <span className="text-[10px] tracking-[0.3em] uppercase opacity-60 -mt-1 text-center">Luxuria Est</span>
      </div>
      <div className="hidden md:flex items-center gap-6">
        {["Directory", "Stores", "Dining", "Events", "Visit"].map((link) => (
          <a key={link} href={`#${link.toLowerCase()}`} className="text-xs uppercase tracking-widest gold-underline cursor-pointer">
            {link}
          </a>
        ))}
      </div>
    </div>
    <div className="flex items-center gap-6">
      <Search className="w-4 h-4 cursor-pointer hover:text-gold transition-colors" />
      <ShoppingBag className="w-4 h-4 cursor-pointer hover:text-gold transition-colors" />
      <Menu className="w-5 h-5 md:hidden cursor-pointer" />
    </div>
  </nav>
);

const Hero = () => {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center grayscale-[20%] brightness-[85%]" 
        style={{ 
          backgroundImage: `url('https://images.unsplash.com/photo-1519567241046-7f570eee3ce6?q=80&w=2670&auto=format&fit=crop')`, 
          transform: `translateY(${scrollY * 0.4}px)`
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-ivory z-1" />
      
      <div className="relative z-10 text-center px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
        >
          <h2 className="text-ivory text-sm uppercase tracking-[0.6em] mb-4">Curating Excellence</h2>
          <h1 className="text-ivory text-5xl md:text-8xl font-serif mb-8 leading-tight">
            Where Every Visit <br /> <span className="italic">Becomes a Memory</span>
          </h1>
          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-ivory text-charcoal px-10 py-4 text-xs uppercase tracking-widest hover:bg-gold hover:text-ivory transition-colors duration-500"
          >
            Discover the Experience
          </motion.button>
        </motion.div>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4 text-ivory/60">
        <span className="text-[10px] uppercase tracking-widest">Scroll to explore</span>
        <div className="w-[1px] h-12 bg-ivory/20 relative overflow-hidden">
          <motion.div 
            animate={{ y: [0, 48] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-0 left-0 w-full h-1/2 bg-gold"
          />
        </div>
      </div>
    </section>
  );
};

const StoreGrid = () => (
  <section id="stores" className="py-24 px-6 max-w-7xl mx-auto">
    <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
      <div className="max-w-xl">
        <h2 className="text-4xl md:text-5xl mb-6">A Curated Boutique Selection</h2>
        <p className="text-charcoal/60 leading-relaxed font-light">
          From heritage maison houses to cutting-edge contemporary designers, discover a world of 
          unparalleled craftsmanship and visionary style.
        </p>
      </div>
      <button className="text-xs uppercase tracking-widest border-b border-gold pb-1 font-medium hover:text-gold transition-colors">
        View All Stores
      </button>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {STORES.map((store, i) => (
        <motion.div
          key={store.id}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: i * 0.1 }}
          viewport={{ once: true }}
          className="group relative cursor-pointer overflow-hidden aspect-[4/5] bg-charcoal"
        >
          <img 
            src={store.image} 
            alt={store.name} 
            className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-700 opacity-80 group-hover:opacity-100"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          <div className="absolute bottom-0 left-0 p-8 w-full transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
            <span className="text-gold text-[10px] uppercase tracking-widest mb-2 block opacity-0 group-hover:opacity-100 transition-opacity delay-100">
              {store.category}
            </span>
            <h3 className="text-ivory text-2xl font-serif">{store.name}</h3>
            <div className="mt-4 flex items-center text-ivory/60 text-[10px] uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity delay-200">
              <span>View Details</span>
              <ChevronRight className="w-3 h-3 ml-1" />
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  </section>
);

const PromotionsSection = () => (
  <section id="events" className="py-24 bg-charcoal text-ivory overflow-hidden">
    <div className="px-6 max-w-7xl mx-auto mb-16">
      <h2 className="text-4xl md:text-5xl mb-4 italic">Moments to Savour</h2>
      <p className="text-ivory/60 uppercase text-[10px] tracking-[0.4em]">Current Events & Seasonal Offerings</p>
    </div>
    
    <div className="flex gap-8 px-6 pb-8 overflow-x-auto custom-scrollbar whitespace-nowrap snap-x">
      {PROMOTIONS.map((promo) => (
        <div key={promo.id} className="min-w-[80vw] md:min-w-[45vw] snap-center">
          <div className="relative h-[300px] mb-6 overflow-hidden">
            <img src={promo.image} alt={promo.title} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
            <div className="absolute top-6 left-6 bg-ivory text-charcoal px-4 py-2 text-[10px] uppercase tracking-widest font-bold">
              {promo.date}
            </div>
          </div>
          <h3 className="text-2xl font-serif mb-2">{promo.title}</h3>
          <button className="text-[10px] uppercase tracking-widest text-gold flex items-center group">
            RSVP or Learn More <ChevronRight className="w-3 h-3 ml-2 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      ))}
    </div>
  </section>
);

const DiningSection = () => (
  <section id="dining" className="py-24 px-6 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
    <motion.div
      initial={{ opacity: 0, x: -50 }}
      whileInView={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
    >
      <h4 className="text-gold text-xs uppercase tracking-[0.4em] mb-4">Epicurean Delights</h4>
      <h2 className="text-5xl md:text-6xl mb-8 leading-tight">Gourmet Journey <br /> of the Senses</h2>
      <p className="text-charcoal/60 mb-8 leading-relaxed font-light">
        Experience a symphony of flavors from award-winning chefs. From intimate fine dining 
        to high-energy artisanal bistros, our culinary landscape is designed to enchant the palate.
      </p>
      <div className="flex flex-col gap-6">
        {["Signature Restaurants", "Artisan Cafes", "The Terrace Lounge"].map((item, i) => (
          <div key={item} className="flex items-center gap-4 group cursor-pointer border-b border-charcoal/10 pb-4">
            <span className="text-gold font-serif italic text-xl">0{i + 1}</span>
            <span className="text-lg group-hover:text-gold transition-colors">{item}</span>
            <ChevronRight className="ml-auto w-4 h-4 text-charcoal/30 group-hover:text-gold transition-colors" />
          </div>
        ))}
      </div>
    </motion.div>
    
    <div className="relative aspect-square">
      <motion.div 
        initial={{ scale: 0.9, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1 }}
        viewport={{ once: true }}
        className="w-full h-full p-8 border border-gold/30"
      >
        <img 
          src="https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?q=80&w=2670&auto=format&fit=crop" 
          alt="Fine Dining" 
          className="w-full h-full object-cover shadow-2xl"
          referrerPolicy="no-referrer"
        />
      </motion.div>
      <div className="absolute -bottom-12 -left-12 w-48 h-64 border border-charcoal/10 bg-ivory p-4 hidden md:block">
        <img 
          src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?q=80&w=2670&auto=format&fit=crop" 
          alt="Chef special" 
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
      </div>
    </div>
  </section>
);

const PlanVisit = () => {
  const [activeFloor, setActiveFloor] = useState(1);

  return (
    <section id="visit" className="py-24 bg-[#EBE7DF]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-5xl mb-4">Plan Your Visit</h2>
          <p className="text-charcoal/60 uppercase text-[10px] tracking-[0.4em]">Essential Information for the Discerning Guest</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2 bg-ivory shadow-xl p-8 min-h-[500px] flex flex-col">
            <div className="flex items-center justify-between mb-8">
              <h3 className="text-2xl font-serif italic">Interactive Directory</h3>
              <div className="flex gap-4">
                {[1, 2, 3].map((floor) => (
                  <button 
                    key={floor}
                    onClick={() => setActiveFloor(floor)}
                    className={`w-12 h-12 rounded-full border text-xs transition-all ${activeFloor === floor ? 'bg-gold text-ivory border-gold' : 'border-charcoal/10 hover:border-gold'}`}
                  >
                    L{floor}
                  </button>
                ))}
              </div>
            </div>
            
            <div className="flex-1 bg-charcoal/5 relative overflow-hidden flex items-center justify-center border border-charcoal/5">
              <span className="text-charcoal/20 uppercase tracking-[0.5em] text-sm italic py-20 px-10 text-center">
                {activeFloor === 1 ? 'Ground Floor: Heritage & Grand Atrium' : activeFloor === 2 ? 'Level 1: Designer Collections' : 'Level 2: Fine Dining & Wellness'}
              </span>
              {/* Simple floor map representation */}
              <div className="absolute inset-12 opacity-30 pointer-events-none">
                <svg viewBox="0 0 400 300" className="w-full h-full">
                  <rect x="20" y="20" width="100" height="80" fill="currentColor" />
                  <rect x="140" y="20" width="100" height="80" fill="currentColor" />
                  <rect x="260" y="20" width="120" height="200" fill="currentColor" />
                  <rect x="20" y="120" width="220" height="160" fill="currentColor" />
                </svg>
              </div>
              <div className="absolute bottom-8 right-8 bg-ivory p-4 shadow-lg flex items-center gap-2">
                <MapPin className="w-4 h-4 text-gold" />
                <span className="text-[10px] uppercase tracking-wider font-bold">You are here: Blue Atrium</span>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-8">
            <div className="bg-ivory p-8 shadow-md">
              <div className="flex items-center gap-4 mb-6">
                <div className="p-3 bg-gold/10 rounded-full">
                  <Clock className="w-5 h-5 text-gold" />
                </div>
                <h4 className="text-xl font-serif">Opening Hours</h4>
              </div>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between border-b border-charcoal/5 pb-2">
                  <span className="text-charcoal/60">Mon - Sat</span>
                  <span>10:00 - 21:00</span>
                </div>
                <div className="flex justify-between border-b border-charcoal/5 pb-2">
                  <span className="text-charcoal/60">Sunday</span>
                  <span>11:00 - 19:00</span>
                </div>
                <div className="flex justify-between text-gold font-bold">
                  <span>Holidays</span>
                  <span>Special Hours apply</span>
                </div>
              </div>
            </div>

            <div className="bg-ivory p-8 shadow-md">
              <div className="flex items-center gap-4 mb-6">
                <div className="p-3 bg-charcoal/5 rounded-full">
                  <Calendar className="w-5 h-5 text-charcoal" />
                </div>
                <h4 className="text-xl font-serif">Concierge Services</h4>
              </div>
              <ul className="space-y-4 text-xs uppercase tracking-widest text-charcoal/60">
                <li className="flex items-center gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-gold" />
                  Valet Parking
                </li>
                <li className="flex items-center gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-gold" />
                  Personal Shopping
                </li>
                <li className="flex items-center gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-gold" />
                  Global Tax Refund
                </li>
                <li className="flex items-center gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-gold" />
                  Bespoke Gift Wrapping
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const LoyaltyProgram = () => (
  <section className="py-32 relative overflow-hidden bg-charcoal text-ivory">
    <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]" />
    <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1 }}
        viewport={{ once: true }}
      >
        <span className="text-gold text-xs uppercase tracking-[0.5em] mb-6 block">Arcadia Privé</span>
        <h2 className="text-5xl md:text-7vw font-serif mb-8 leading-[0.9]">Elevate Your <br /> <span className="italic">Experience</span></h2>
        <p className="text-ivory/60 text-lg mb-12 max-w-2xl mx-auto leading-relaxed font-light">
          Unlock exclusive benefits, from private store previews and points on every purchase to 
          VIP invitations to the season's most sought-after events.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
          <button className="bg-gold text-ivory px-12 py-5 text-xs uppercase tracking-widest w-full sm:w-auto hover:bg-ivory hover:text-charcoal transition-all duration-500 font-bold cursor-pointer">
            Join the Program
          </button>
          <button className="border border-ivory/30 text-ivory px-12 py-5 text-xs uppercase tracking-widest w-full sm:w-auto hover:bg-ivory hover:text-charcoal transition-all duration-500 cursor-pointer">
            Learn More
          </button>
        </div>
      </motion.div>
    </div>
  </section>
);

const Footer = () => (
  <footer className="bg-ivory border-t border-charcoal/10 pt-24 pb-12 px-6">
    <div className="max-w-7xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
        <div>
          <div className="flex flex-col mb-8">
            <span className="text-3xl font-serif tracking-widest uppercase">The Arcadia</span>
            <span className="text-[10px] tracking-[0.3em] uppercase opacity-60">Luxuria Est</span>
          </div>
          <p className="text-charcoal/60 text-sm leading-relaxed mb-8 font-light">
            The world's most prestigious destination for those who appreciate the finer details 
            of lifestyle, fashion, and culture.
          </p>
          <div className="flex gap-4">
            {[Instagram, Facebook, Twitter].map((Icon, i) => (
              <a key={i} href="#" className="p-3 border border-charcoal/10 rounded-full hover:border-gold hover:text-gold transition-all">
                <Icon className="w-4 h-4" />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="text-sm uppercase tracking-widest font-bold mb-8">Explore</h4>
          <ul className="space-y-4 text-xs uppercase tracking-widest text-charcoal/60">
            {["Boutiques", "Dining", "Gallery", "Services", "Sustainability"].map(item => (
              <li key={item}><a href="#" className="hover:text-gold transition-colors">{item}</a></li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-sm uppercase tracking-widest font-bold mb-8">Information</h4>
          <ul className="space-y-4 text-xs uppercase tracking-widest text-charcoal/60">
            {["Location", "Parking", "Connectivity", "Gift Cards", "Press"].map(item => (
              <li key={item}><a href="#" className="hover:text-gold transition-colors">{item}</a></li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-sm uppercase tracking-widest font-bold mb-8">Newsletter</h4>
          <p className="text-charcoal/60 text-xs leading-relaxed mb-6 font-light">
            Subscribe to receive exclusive news and event invitations.
          </p>
          <div className="relative">
            <input 
              type="email" 
              placeholder="Email Address" 
              className="w-full bg-transparent border-b border-charcoal/20 py-3 text-xs focus:outline-none focus:border-gold pr-10"
            />
            <button className="absolute right-0 top-1/2 -translate-y-1/2 hover:text-gold transition-colors">
              <Mail className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      <div className="border-t border-charcoal/5 pt-12 flex flex-col md:flex-row justify-between items-center gap-6">
        <span className="text-[10px] uppercase tracking-widest text-charcoal/40">
          © {new Date().getFullYear()} The Arcadia Destination. All rights reserved.
        </span>
        <div className="flex gap-8 text-[10px] uppercase tracking-widest text-charcoal/40">
          <a href="#" className="hover:text-charcoal transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-charcoal transition-colors">Terms of Use</a>
        </div>
      </div>
    </div>
  </footer>
);

export default function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <Hero />
        <StoreGrid />
        <PromotionsSection />
        <DiningSection />
        <PlanVisit />
        <LoyaltyProgram />
      </main>
      <Footer />
    </div>
  );
}
