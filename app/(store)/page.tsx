"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useInView, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import {
  MapPin,
  Star,
  Clock,
  Truck,
  Award,
  Search,
  Pizza,
  Beef,
  Sandwich,
  UtensilsCrossed,
  CupSoda,
  Cake,
  Gift,
  Utensils,
  Quote,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import MenuItemCard, { type MenuItemData } from "@/components/menu/MenuItemCard";

// ─── Mock Data ────────────────────────────────────────────────
const HERO_ITEM = {
  badge: "Today's Special",
  title: "Spicy Paneer Volcano",
  description:
    "Double cheese burst loaded with extra spicy peri-peri paneer, jalapeños, and our secret volcano sauce.",
  price: 449,
  originalPrice: 599,
  image:
    "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&q=80&w=1200&h=800",
};

const CATEGORIES = [
  { id: "1", name: "Veg Pizza", icon: Pizza },
  { id: "2", name: "Non-Veg Pizza", icon: Beef },
  { id: "3", name: "Burgers", icon: Sandwich },
  { id: "4", name: "Sides", icon: UtensilsCrossed },
  { id: "5", name: "Beverages", icon: CupSoda },
  { id: "6", name: "Desserts", icon: Cake },
  { id: "7", name: "Combos", icon: Gift },
  { id: "8", name: "Pasta", icon: Utensils },
];

const BEST_SELLERS: MenuItemData[] = [
  {
    id: "b1",
    name: "Margherita Classica",
    description: "San Marzano tomatoes, fresh mozzarella, aromatic basil leaves",
    price: 299,
    imageUrl:
      "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&q=80&w=600&h=450",
    isVeg: true,
    isBestSeller: true,
  },
  {
    id: "b2",
    name: "Pepperoni Overload",
    description: "Double pepperoni, mozzarella, red onions, and chili flakes",
    price: 449,
    imageUrl:
      "https://images.unsplash.com/photo-1628840042765-356cda07504e?auto=format&fit=crop&q=80&w=600&h=450",
    isVeg: false,
    isBestSeller: true,
  },
  {
    id: "b3",
    name: "Farmhouse Special",
    description: "Capsicum, onion, tomato, mushroom with Italian herbs",
    price: 359,
    imageUrl:
      "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&q=80&w=600&h=450",
    isVeg: true,
    isBestSeller: true,
  },
  {
    id: "b4",
    name: "BBQ Chicken Supreme",
    description: "Smoky BBQ chicken, caramelized onions, jalapeños",
    price: 499,
    imageUrl:
      "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&q=80&w=600&h=450",
    isVeg: false,
    isBestSeller: true,
  },
];

const REVIEWS = [
  {
    id: 1,
    name: "Rahul Sharma",
    rating: 5,
    text: "Absolutely the best pizza in Delhi! The crust is perfectly thin and crispy, and the toppings are always fresh. My go-to for weekend dinners.",
    date: "2 days ago",
    initial: "RS",
    orderedItem: "Margherita Classica",
  },
  {
    id: 2,
    name: "Priya Mehra",
    rating: 5,
    text: "Delivery was super fast — arrived in just 25 minutes! Pizza was piping hot and tasted amazing. The paneer pizza is a must try.",
    date: "1 week ago",
    initial: "PM",
    orderedItem: "Paneer Tikka Pizza",
  },
  {
    id: 3,
    name: "Amit Kumar",
    rating: 4,
    text: "Great value for money. The combo deals are fantastic. Everything else is perfect!",
    date: "2 weeks ago",
    initial: "AK",
    orderedItem: "Family Feast Combo",
  },
  {
    id: 4,
    name: "Sneha Gupta",
    rating: 5,
    text: "The BBQ Chicken pizza here is something else! Rich smoky flavors with the perfect amount of cheese. Highly recommended for chicken lovers.",
    date: "3 weeks ago",
    initial: "SG",
    orderedItem: "BBQ Chicken Supreme",
  },
  {
    id: 5,
    name: "Vikram Singh",
    rating: 5,
    text: "Tried the new Spicy Paneer Volcano and it actually lives up to its name! Warning: it's seriously hot but so delicious.",
    date: "4 days ago",
    initial: "VS",
    orderedItem: "Spicy Paneer Volcano",
  },
  {
    id: 6,
    name: "Anjali Rao",
    rating: 5,
    text: "The Choco Lava cake is to die for. Perfectly molten center and not overly sweet. It's the perfect way to end a meal.",
    date: "2 weeks ago",
    initial: "AR",
    orderedItem: "Choco Lava Cake",
  },
  {
    id: 7,
    name: "Karan Johar",
    rating: 5,
    text: "Consistently good quality. I've ordered 10+ times and it's never disappointed. The crust quality is better than most chain pizzerias.",
    date: "1 month ago",
    initial: "KJ",
    orderedItem: "Farmhouse Supreme",
  },
  {
    id: 8,
    name: "Ishita Dutta",
    rating: 4,
    text: "Loaded fries were a bit soggy this time, but the pizza was top notch. Customer service handled my concern immediately. 5 stars for service!",
    date: "3 days ago",
    initial: "ID",
    orderedItem: "Loaded Fries",
  },
];

const USP_ITEMS = [
  { icon: Clock, title: "30 Min Delivery", desc: "Or it's free!" },
  { icon: Award, title: "Fresh Ingredients", desc: "Daily sourced" },
  { icon: Truck, title: "Free Delivery", desc: "On orders ₹499+" },
];

// ─── Animated Section Wrapper ─────────────────────────────────
function FadeInSection({
  children,
  className = "",
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
      transition={{ duration: 0.6, ease: "easeOut", delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

import { useLocationStore } from "@/store/location";

// ─── Main Page ────────────────────────────────────────────────
export default function HomePage() {
  const { address } = useLocationStore();

  const { scrollY } = useScroll();
  const yParallax = useTransform(scrollY, [0, 500], [0, 150]);

  return (
    <div className="flex flex-col pb-24 md:pb-0">
      {/* ═══ Hero Section (Full Width Background) ═══ */}
      <div className="relative w-full overflow-hidden">
        {/* Doodle Background Pattern — Full Width behind the card */}
        <div 
          className="absolute inset-0 z-0 opacity-[0.18] pointer-events-none mix-blend-multiply" 
          style={{ 
            backgroundImage: "url('/doodle-pattern.png')", 
            backgroundSize: "400px", 
            backgroundRepeat: "repeat" 
          }} 
        />
        
        <section className="relative z-10 px-4 md:px-6 lg:px-8 max-w-7xl mx-auto w-full pt-6 pb-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.25, 1, 0.5, 1] }}
            className="relative rounded-[2rem] overflow-hidden min-h-[380px] md:min-h-[460px] shadow-[0_20px_40px_-15px_rgba(227,24,55,0.15)] group"
          >
            {/* Background Image */}
            <motion.div style={{ y: yParallax }} className="absolute inset-x-0 -top-32 -bottom-32 z-0">
              <Image
                src={HERO_ITEM.image}
                alt={HERO_ITEM.title}
                fill
                priority
                sizes="100vw"
                className="object-cover transition-transform duration-[1.5s] ease-out group-hover:scale-105"
              />
            </motion.div>

            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-transparent" />
            
            {/* Breathing Animated Orbs */}
            <motion.div 
              animate={{ 
                scale: [1, 1.2, 1],
                opacity: [0.3, 0.5, 0.3],
                x: [0, 50, 0],
                y: [0, 30, 0]
              }}
              transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
              className="absolute top-1/4 -left-20 w-80 h-80 bg-primary/30 rounded-full blur-[100px] pointer-events-none mix-blend-screen" 
            />
            <motion.div 
              animate={{ 
                scale: [1, 1.3, 1],
                opacity: [0.2, 0.4, 0.2],
                x: [0, -40, 0],
                y: [0, -50, 0]
              }}
              transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              className="absolute bottom-1/4 -right-20 w-96 h-96 bg-accent-orange/20 rounded-full blur-[120px] pointer-events-none mix-blend-screen" 
            />

            {/* Content */}
            <div className="relative z-10 h-full flex flex-col justify-end p-6 md:p-10 lg:p-12">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.5 }}
                className="max-w-lg"
              >
                <span className="inline-block bg-primary text-white px-3.5 py-1 rounded-full text-xs font-semibold tracking-wider uppercase mb-4">
                  {HERO_ITEM.badge}
                </span>

                <h1 className="font-[family-name:var(--font-display)] text-3xl md:text-4xl lg:text-5xl font-bold text-white tracking-tight leading-tight mb-3">
                  {HERO_ITEM.title}
                </h1>

                <p className="text-white/80 text-sm md:text-base leading-relaxed mb-6 max-w-md">
                  {HERO_ITEM.description}
                </p>

                <div className="flex items-center gap-4">
                  <Link href="/menu">
                    <motion.button
                      className="relative overflow-hidden flex items-center gap-2 bg-white text-primary px-7 py-3.5 rounded-xl font-bold hover:text-white hover:bg-primary transition-all duration-300 group cursor-pointer shadow-[0_8px_30px_rgb(0,0,0,0.12)] hover:shadow-[var(--shadow-button-hover)]"
                      whileTap={{ scale: 0.96 }}
                      whileHover={{ y: -2 }}
                      suppressHydrationWarning={true}
                    >
                      Order Now — ₹{HERO_ITEM.price}
                      <ChevronRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                    </motion.button>
                  </Link>
                  <span className="text-white/50 line-through text-lg">
                    ₹{HERO_ITEM.originalPrice}
                  </span>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </section>
      </div>

      {/* ═══ USP Marquee ═══ */}
      <section className="w-full py-8 bg-white border-y border-warm-200/50 overflow-hidden">
        <div className="flex whitespace-nowrap">
          <motion.div 
            animate={{ x: ["0%", "-50%"] }}
            transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
            className="flex items-center gap-12 px-6"
          >
            {[...USP_ITEMS, ...USP_ITEMS, ...USP_ITEMS, ...USP_ITEMS].map((item, i) => (
              <div key={i} className="flex items-center gap-4 group">
                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center transition-transform group-hover:scale-110">
                  <item.icon className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h3 className="font-bold text-warm-900 uppercase tracking-widest text-sm">
                    {item.title}
                  </h3>
                  <p className="text-warm-500 text-xs font-medium">
                    {item.desc}
                  </p>
                </div>
                <div className="w-1.5 h-1.5 rounded-full bg-warm-300 ml-8" />
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ═══ Categories ═══ */}
      <FadeInSection className="px-4 md:px-6 lg:px-8 max-w-7xl mx-auto w-full py-6">
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-xl md:text-2xl font-bold tracking-tight text-warm-900">
            What are you craving?
          </h2>
        </div>

        <div className="grid grid-cols-4 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-3">
          {CATEGORIES.map((cat, i) => (
            <motion.div
              key={cat.id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 + i * 0.05 }}
            >
              <Link href={`/menu?category=${cat.id}`}>
                <div className="relative flex flex-col items-center justify-center p-3 md:p-4 bg-white/60 backdrop-blur-md rounded-2xl border border-white/80 cursor-pointer hover:border-primary/30 transition-all group overflow-hidden"
                  style={{ boxShadow: "var(--shadow-card)" }}
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-white/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
                  <div className="w-12 h-12 md:w-14 md:h-14 rounded-xl bg-gradient-to-br from-primary/5 to-accent-orange/5 flex items-center justify-center mb-2 group-hover:scale-110 group-hover:-rotate-6 transition-transform duration-500 ease-[cubic-bezier(0.25,1,0.5,1)]">
                    <cat.icon className="w-6 h-6 md:w-7 md:h-7 text-primary/80" strokeWidth={1.5} />
                  </div>
                  <span className="text-xs md:text-sm font-medium text-warm-700 text-center leading-tight group-hover:text-primary transition-colors">
                    {cat.name}
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </FadeInSection>

      {/* ═══ Best Sellers ═══ */}
      <FadeInSection className="py-10 md:py-14 bg-warm-100/50">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-xl md:text-2xl font-bold tracking-tight text-warm-900">
                Most Popular
              </h2>
              <p className="text-warm-500 text-sm mt-1">
                Loved by thousands of pizza fans
              </p>
            </div>
            <Link
              href="/menu"
              className="text-primary font-semibold text-sm hover:underline flex items-center gap-1"
            >
              See All <ChevronRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
            {BEST_SELLERS.map((item, i) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <MenuItemCard item={item} />
              </motion.div>
            ))}
          </div>
        </div>
      </FadeInSection>

      {/* ═══ CTA Banner ═══ */}
      <FadeInSection className="px-4 md:px-6 lg:px-8 max-w-7xl mx-auto w-full py-10">
        <div className="relative bg-gradient-to-r from-primary to-[#b91c1c] rounded-3xl overflow-hidden p-8 md:p-12 text-white">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/4 blur-3xl" />
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-black/10 rounded-full translate-y-1/2 -translate-x-1/4 blur-2xl" />

          <div className="relative z-10 max-w-md">
            <h2 className="font-[family-name:var(--font-display)] text-2xl md:text-3xl font-bold tracking-tight mb-3">
              Hungry? We&apos;ve got you covered
            </h2>
            <p className="text-white/80 mb-6 text-sm md:text-base leading-relaxed">
              Browse our full menu with 50+ items. From classic pizzas to indulgent
              desserts — there&apos;s something for everyone.
            </p>
            <Link href="/menu">
              <motion.button
                className="bg-white text-primary px-8 py-3.5 rounded-xl font-bold shadow-[0_8px_30px_rgb(0,0,0,0.12)] hover:shadow-[var(--shadow-button-hover)] hover:bg-primary hover:text-white transition-all duration-300 group flex items-center gap-2 cursor-pointer"
                whileTap={{ scale: 0.96 }}
                whileHover={{ y: -2 }}
                suppressHydrationWarning={true}
              >
                <Search className="w-4 h-4" />
                Explore Menu
                <ChevronRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </motion.button>
            </Link>
          </div>
        </div>
      </FadeInSection>

      {/* ═══ Reviews (Wall of Love Carousel) ═══ */}
      <FadeInSection className="py-16 md:py-24 bg-warm-50/50">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
            <div className="text-left">
              <h2 className="font-[family-name:var(--font-display)] text-3xl md:text-4xl font-bold tracking-tight text-warm-900 mb-3">
                Wall of Love
              </h2>
              <div className="flex items-center gap-2">
                <div className="flex items-center gap-1">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <Star
                      key={i}
                      className="w-4 h-4 text-amber-400 fill-amber-400"
                    />
                  ))}
                </div>
                <p className="text-warm-500 font-medium text-xs">
                  Average <span className="text-warm-900 font-bold">4.8/5</span> from 320+ happy foodies
                </p>
              </div>
            </div>

            {/* Navigation Buttons */}
            <div className="flex items-center gap-3">
              <button 
                onClick={() => {
                  const container = document.getElementById('reviews-container');
                  if (container) container.scrollBy({ left: -container.offsetWidth / 3, behavior: 'smooth' });
                }}
                className="w-12 h-12 rounded-full bg-white shadow-sm border border-warm-200 flex items-center justify-center text-warm-600 hover:text-primary hover:border-primary/50 transition-all cursor-pointer"
                suppressHydrationWarning={true}
              >
                <ChevronLeft size={20} />
              </button>
              <button 
                onClick={() => {
                  const container = document.getElementById('reviews-container');
                  if (container) container.scrollBy({ left: container.offsetWidth / 3, behavior: 'smooth' });
                }}
                className="w-12 h-12 rounded-full bg-white shadow-sm border border-warm-200 flex items-center justify-center text-warm-600 hover:text-primary hover:border-primary/50 transition-all cursor-pointer"
                suppressHydrationWarning={true}
              >
                <ChevronRight size={20} />
              </button>
            </div>
          </div>

          <div 
            id="reviews-container"
            className="flex gap-6 overflow-x-auto scrollbar-hide snap-x snap-mandatory pb-8 -mx-4 px-4 md:mx-0 md:px-0"
          >
            {REVIEWS.map((review, i) => (
              <motion.div
                key={review.id}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ 
                  delay: i * 0.05, 
                  duration: 0.4
                }}
                className="flex-shrink-0 w-[85vw] sm:w-[45vw] lg:w-[calc(33.333%-16px)] snap-center relative group bg-white/70 backdrop-blur-md p-6 rounded-[2.5rem] border border-white/80 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_20px_40px_rgb(0,0,0,0.08)] transition-all duration-500"
              >
                {/* Decorative Quote Mark */}
                <div className="absolute top-4 right-8 text-primary/5 group-hover:text-primary/10 transition-colors duration-500">
                  <Quote size={64} fill="currentColor" />
                </div>

                {/* Card Header */}
                <div className="relative z-10 flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary/10 to-accent-orange/10 flex items-center justify-center text-primary font-bold text-sm shadow-inner">
                    {review.initial}
                  </div>
                  <div>
                    <h4 className="font-bold text-warm-900 text-sm">
                      {review.name}
                    </h4>
                    <div className="flex items-center gap-2 mt-0.5">
                      <div className="flex">
                        {[1, 2, 3, 4, 5].map((s) => (
                          <Star
                            key={s}
                            className={`w-3 h-3 ${
                              s <= review.rating
                                ? "text-amber-400 fill-amber-400"
                                : "text-warm-200"
                            }`}
                          />
                        ))}
                      </div>
                      <span className="text-warm-400 text-[10px] font-medium uppercase tracking-wider">{review.date}</span>
                    </div>
                  </div>
                </div>

                {/* Ordered Item Badge */}
                <div className="relative z-10 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-primary/5 border border-primary/10 text-[10px] font-bold text-primary mb-4">
                  <Pizza size={10} />
                  Ordered: {review.orderedItem}
                </div>

                {/* Content */}
                <p className="relative z-10 text-warm-600 text-sm leading-relaxed italic line-clamp-4 min-h-[5rem]">
                  &ldquo;{review.text}&rdquo;
                </p>

                {/* Footer / Badge */}
                <div className="relative z-10 flex items-center gap-2 mt-6 pt-4 border-t border-warm-100/50">
                  <div className="w-5 h-5 rounded-full bg-blue-500 flex items-center justify-center text-white scale-75">
                    <Star size={10} fill="currentColor" />
                  </div>
                  <span className="text-[10px] font-bold text-warm-400 uppercase tracking-widest">Verified Google Review</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </FadeInSection>
    </div>
  );
}
