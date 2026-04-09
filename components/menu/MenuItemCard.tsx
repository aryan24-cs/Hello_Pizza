"use client";

import Image from "next/image";
import { motion, useMotionValue, useTransform, useSpring } from "framer-motion";
import { Plus, Minus, Star, Pizza } from "lucide-react";
import VegBadge from "./VegBadge";
import { useCartStore, type CartItem } from "@/store/cart";
import { useState, useRef } from "react";

export interface MenuItemData {
  id: string;
  name: string;
  description?: string;
  price: number;
  imageUrl?: string;
  isVeg: boolean;
  isBestSeller?: boolean;
  hasVariants?: boolean;
  categoryId?: string;
}

interface MenuItemCardProps {
  item: MenuItemData;
  onCustomize?: (item: MenuItemData) => void;
}

export default function MenuItemCard({ item, onCustomize }: MenuItemCardProps) {
  const { items, addItem, updateQuantity, removeItem } = useCartStore();
  const [justAdded, setJustAdded] = useState(false);

  // Find all cart items for this menu item
  const cartItems = items.filter((ci) => ci.menuItemId === item.id);
  const totalQty = cartItems.reduce((sum, ci) => sum + ci.quantity, 0);

  const handleAdd = () => {
    if (item.hasVariants && onCustomize) {
      onCustomize(item);
      return;
    }

    const newItem: CartItem = {
      id: `${item.id}-${Date.now()}`,
      menuItemId: item.id,
      name: item.name,
      price: item.price,
      quantity: 1,
      imageUrl: item.imageUrl,
      totalPrice: item.price,
    };
    addItem(newItem);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 600);
  };

  const handleIncrement = () => {
    if (cartItems.length === 1) {
      updateQuantity(cartItems[0].id, cartItems[0].quantity + 1);
    } else if (item.hasVariants && onCustomize) {
      onCustomize(item);
    } else {
      handleAdd();
    }
  };

  const handleDecrement = () => {
    if (cartItems.length === 1) {
      if (cartItems[0].quantity === 1) {
        removeItem(cartItems[0].id);
      } else {
        updateQuantity(cartItems[0].id, cartItems[0].quantity - 1);
      }
    }
  };

  const cardRef = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x);
  const mouseYSpring = useSpring(y);

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["10deg", "-10deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-10deg", "10deg"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    const xPct = (mouseX / width) - 0.5;
    const yPct = (mouseY / height) - 0.5;
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="group bg-gradient-to-b from-white to-warm-50/80 rounded-2xl overflow-hidden border border-white flex flex-col h-full backdrop-blur-sm relative"
      style={{ 
        boxShadow: "var(--shadow-card)",
        rotateX,
        rotateY,
        transformStyle: "preserve-3d"
      }}
      whileHover={{
        y: -6,
        boxShadow: "var(--shadow-card-hover)",
      }}
      transition={{ duration: 0.4, ease: [0.25, 1, 0.5, 1] }}
    >
      {/* Subtle border glow on hover */}
      <div className="absolute inset-0 border border-primary/0 group-hover:border-primary/10 rounded-2xl transition-colors duration-500 z-10 pointer-events-none" />
      {/* Image */}
      <div 
        className="relative aspect-[4/3] overflow-hidden bg-warm-100"
        style={{ transform: "translateZ(50px)" }}
      >
        {item.imageUrl ? (
          <Image
            src={item.imageUrl}
            alt={item.name}
            fill
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            className="object-cover transition-all duration-700 ease-[cubic-bezier(0.25,1,0.5,1)] group-hover:scale-110 group-hover:-rotate-2"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-warm-100 to-warm-200 text-warm-300">
            <Pizza className="w-12 h-12" strokeWidth={1.5} />
          </div>
        )}

        {/* Best Seller Badge */}
        {item.isBestSeller && (
          <div className="absolute top-3 right-3 bg-accent-orange text-white px-2.5 py-1 rounded-full text-xs font-semibold flex items-center gap-1 shadow-md">
            <Star className="w-3 h-3 fill-current" />
            Best Seller
          </div>
        )}
      </div>

      {/* Content */}
      <div 
        className="p-4 flex flex-col flex-grow"
        style={{ transform: "translateZ(30px)" }}
      >
        {/* Veg badge + Name */}
        <div className="flex items-start gap-2 mb-1">
          <VegBadge isVeg={item.isVeg} size="sm" />
          <h3 className="font-semibold text-warm-800 text-base leading-tight line-clamp-1 -mt-0.5">
            {item.name}
          </h3>
        </div>

        {/* Description */}
        {item.description && (
          <p className="text-sm text-warm-500 line-clamp-2 mt-1 min-h-[2.5rem] leading-relaxed">
            {item.description}
          </p>
        )}

        {/* Price + Add Button */}
        <div className="flex items-center justify-between mt-auto pt-4">
          <span className="text-lg font-bold text-warm-800">₹{item.price}</span>

          {totalQty === 0 ? (
            <motion.button
              onClick={handleAdd}
              className="relative overflow-hidden flex justify-center items-center gap-1.5 bg-primary text-white px-5 py-2.5 rounded-xl text-sm font-semibold cursor-pointer transition-all hover:shadow-[var(--shadow-button-hover)]"
              style={{ boxShadow: "var(--shadow-button)" }}
              whileTap={{ scale: 0.92 }}
              whileHover={{ y: -2 }}
              animate={
                justAdded
                  ? { scale: [1, 1.15, 1], backgroundColor: ["#e31837", "#22c55e", "#e31837"] }
                  : {}
              }
              transition={{ duration: 0.35 }}
              suppressHydrationWarning={true}
            >
              <Plus className="w-4 h-4" strokeWidth={2.5} />
              ADD
            </motion.button>
          ) : (
            <div className="flex items-center bg-primary/5 border border-primary/20 rounded-xl overflow-hidden">
              <motion.button
                onClick={handleDecrement}
                className="w-9 h-9 flex items-center justify-center text-primary hover:bg-primary/10 transition-colors cursor-pointer"
                whileTap={{ scale: 0.9 }}
                suppressHydrationWarning={true}
              >
                <Minus className="w-4 h-4" strokeWidth={2.5} />
              </motion.button>
              <motion.span
                key={totalQty}
                initial={{ scale: 0.5 }}
                animate={{ scale: 1 }}
                className="w-8 text-center font-semibold text-primary text-sm"
              >
                {totalQty}
              </motion.span>
              <motion.button
                onClick={handleIncrement}
                className="w-9 h-9 flex items-center justify-center text-primary hover:bg-primary/10 transition-colors cursor-pointer"
                whileTap={{ scale: 0.9 }}
                suppressHydrationWarning={true}
              >
                <Plus className="w-4 h-4" strokeWidth={2.5} />
              </motion.button>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}
