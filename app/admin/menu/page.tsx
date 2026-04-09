"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import {
  Plus,
  Search,
  Edit2,
  Trash2,
  X,
  ChevronDown,
  Eye,
  EyeOff,
  Save,
  Loader2,
} from "lucide-react";
import VegBadge from "@/components/menu/VegBadge";

// Mock menu items
const MOCK_ITEMS = [
  { id: "1", name: "Margherita Classica", category: "Veg Pizza", price: 299, isVeg: true, isAvailable: true, isBestSeller: true, imageUrl: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&q=80&w=200&h=200", totalOrders: 145 },
  { id: "2", name: "Farmhouse Supreme", category: "Veg Pizza", price: 389, isVeg: true, isAvailable: true, isBestSeller: false, imageUrl: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&q=80&w=200&h=200", totalOrders: 67 },
  { id: "3", name: "Paneer Tikka Pizza", category: "Veg Pizza", price: 429, isVeg: true, isAvailable: true, isBestSeller: true, imageUrl: "https://images.unsplash.com/photo-1588315029754-2dd089d39a1a?auto=format&fit=crop&q=80&w=200&h=200", totalOrders: 98 },
  { id: "4", name: "Pepperoni Overload", category: "Non-Veg Pizza", price: 449, isVeg: false, isAvailable: true, isBestSeller: true, imageUrl: "https://images.unsplash.com/photo-1628840042765-356cda07504e?auto=format&fit=crop&q=80&w=200&h=200", totalOrders: 112 },
  { id: "5", name: "BBQ Chicken Supreme", category: "Non-Veg Pizza", price: 499, isVeg: false, isAvailable: false, isBestSeller: false, imageUrl: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&q=80&w=200&h=200", totalOrders: 87 },
  { id: "6", name: "Classic Veg Burger", category: "Burgers", price: 149, isVeg: true, isAvailable: true, isBestSeller: false, imageUrl: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&q=80&w=200&h=200", totalOrders: 54 },
  { id: "7", name: "Garlic Bread (4 pcs)", category: "Sides", price: 129, isVeg: true, isAvailable: true, isBestSeller: false, imageUrl: "https://images.unsplash.com/photo-1619531040576-f9416b97c9af?auto=format&fit=crop&q=80&w=200&h=200", totalOrders: 89 },
  { id: "8", name: "Choco Lava Cake", category: "Desserts", price: 179, isVeg: true, isAvailable: true, isBestSeller: true, imageUrl: "https://images.unsplash.com/photo-1624353365286-3f8d62daad51?auto=format&fit=crop&q=80&w=200&h=200", totalOrders: 76 },
];

type MenuItem = typeof MOCK_ITEMS[number];
type EditItem = Partial<MenuItem> & { isNew?: boolean };

export default function MenuManagementPage() {
  const [items, setItems] = useState(MOCK_ITEMS);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [editItem, setEditItem] = useState<EditItem | null>(null);
  const [saving, setSaving] = useState(false);

  const categories = ["All", ...Array.from(new Set(items.map((i) => i.category)))];

  const filtered = items.filter((item) => {
    const matchesCat = selectedCategory === "All" || item.category === selectedCategory;
    const matchesSearch = !searchQuery || item.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesSearch;
  });

  const toggleAvailability = (id: string) => {
    setItems((prev) =>
      prev.map((i) => (i.id === id ? { ...i, isAvailable: !i.isAvailable } : i))
    );
  };

  const deleteItem = (id: string) => {
    if (confirm("Are you sure you want to delete this item?")) {
      setItems((prev) => prev.filter((i) => i.id !== id));
    }
  };

  const handleSave = async () => {
    if (!editItem) return;
    setSaving(true);
    await new Promise((r) => setTimeout(r, 800));

    if (editItem.isNew) {
      const newItem: MenuItem = {
        id: String(Date.now()),
        name: editItem.name || "New Item",
        category: editItem.category || "Veg Pizza",
        price: editItem.price || 0,
        isVeg: editItem.isVeg ?? true,
        isAvailable: true,
        isBestSeller: false,
        imageUrl: editItem.imageUrl || "",
        totalOrders: 0,
      };
      setItems((prev) => [...prev, newItem]);
    } else {
      setItems((prev) =>
        prev.map((i) => (i.id === editItem.id ? { ...i, ...editItem } : i))
      );
    }

    setSaving(false);
    setEditItem(null);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-warm-900">Menu Management</h1>
          <p className="text-warm-500 text-sm mt-1">
            {items.length} items • {items.filter((i) => i.isAvailable).length} available
          </p>
        </div>
        <motion.button
          onClick={() =>
            setEditItem({
              isNew: true,
              name: "",
              category: "Veg Pizza",
              price: 0,
              isVeg: true,
              imageUrl: "",
            })
          }
          className="flex items-center gap-2 bg-primary text-white px-5 py-2.5 rounded-xl font-semibold hover:bg-[#cc1530] transition-colors cursor-pointer"
          whileTap={{ scale: 0.95 }}
        >
          <Plus className="w-4 h-4" />
          Add Item
        </motion.button>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
        <div className="flex overflow-x-auto scrollbar-hide gap-1.5">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all cursor-pointer ${
                selectedCategory === cat
                  ? "bg-primary text-white"
                  : "bg-warm-100 text-warm-600 hover:bg-warm-200"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="relative flex-1 max-w-xs">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-warm-400" />
          <input
            type="text"
            placeholder="Search items..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-4 py-2.5 bg-white border border-warm-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all placeholder:text-warm-400"
          />
        </div>
      </div>

      {/* Items Table */}
      <div className="bg-white rounded-2xl border border-warm-200/60 overflow-hidden" style={{ boxShadow: "var(--shadow-card)" }}>
        {/* Desktop Table Header */}
        <div className="hidden md:grid grid-cols-[auto_1fr_120px_100px_100px_80px_100px] gap-4 px-5 py-3 bg-warm-50 text-xs font-semibold text-warm-500 uppercase tracking-wider border-b border-warm-200">
          <span className="w-14">Image</span>
          <span>Name</span>
          <span>Category</span>
          <span>Price</span>
          <span>Orders</span>
          <span>Status</span>
          <span>Actions</span>
        </div>

        {/* Items */}
        <div className="divide-y divide-warm-100">
          {filtered.map((item) => (
            <div
              key={item.id}
              className={`px-5 py-3.5 flex items-center gap-4 hover:bg-warm-50 transition-colors ${
                !item.isAvailable ? "opacity-60" : ""
              }`}
            >
              {/* Image */}
              <div className="w-14 h-14 rounded-xl overflow-hidden bg-warm-100 flex-shrink-0 relative">
                {item.imageUrl ? (
                  <Image
                    src={item.imageUrl}
                    alt={item.name}
                    fill
                    sizes="56px"
                    className="object-cover"
                  />
                ) : (
                  <div className="flex items-center justify-center w-full h-full text-xl">
                    🍕
                  </div>
                )}
              </div>

              {/* Name */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-1.5">
                  <VegBadge isVeg={item.isVeg} size="sm" />
                  <span className="font-semibold text-warm-800 text-sm truncate">
                    {item.name}
                  </span>
                  {item.isBestSeller && (
                    <span className="text-xs text-accent-orange font-semibold hidden sm:inline">
                      ★ Best Seller
                    </span>
                  )}
                </div>
                <span className="text-xs text-warm-500 md:hidden">{item.category}</span>
              </div>

              {/* Category (desktop) */}
              <span className="hidden md:block text-sm text-warm-600 w-[120px]">
                {item.category}
              </span>

              {/* Price */}
              <span className="font-semibold text-warm-800 text-sm w-[100px] hidden md:block">
                ₹{item.price}
              </span>

              {/* Orders */}
              <span className="text-sm text-warm-600 w-[100px] hidden md:block">
                {item.totalOrders}
              </span>

              {/* Status */}
              <div className="w-[80px] hidden md:block">
                <button
                  onClick={() => toggleAvailability(item.id)}
                  className="cursor-pointer"
                  title={item.isAvailable ? "Available" : "Unavailable"}
                >
                  {item.isAvailable ? (
                    <Eye className="w-4 h-4 text-green-600" />
                  ) : (
                    <EyeOff className="w-4 h-4 text-warm-400" />
                  )}
                </button>
              </div>

              {/* Actions */}
              <div className="flex items-center gap-1">
                <button
                  onClick={() => setEditItem(item)}
                  className="p-2 rounded-lg hover:bg-warm-100 text-warm-500 hover:text-primary transition-colors cursor-pointer"
                >
                  <Edit2 className="w-4 h-4" />
                </button>
                <button
                  onClick={() => deleteItem(item.id)}
                  className="p-2 rounded-lg hover:bg-red-50 text-warm-500 hover:text-red-500 transition-colors cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Edit Modal */}
      <AnimatePresence>
        {editItem && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/50 z-50 backdrop-blur-sm"
              onClick={() => setEditItem(null)}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="fixed inset-0 flex items-center justify-center z-[60] p-4"
            >
              <div className="bg-white rounded-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto" style={{ boxShadow: "var(--shadow-card-hover)" }}>
                {/* Modal Header */}
                <div className="p-5 border-b border-warm-200/50 flex items-center justify-between sticky top-0 bg-white rounded-t-2xl">
                  <h2 className="font-bold text-warm-900 text-lg">
                    {editItem.isNew ? "Add New Item" : "Edit Item"}
                  </h2>
                  <button
                    onClick={() => setEditItem(null)}
                    className="p-2 rounded-lg hover:bg-warm-100 text-warm-500 cursor-pointer"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {/* Modal Body */}
                <div className="p-5 space-y-4">
                  <div>
                    <label className="text-xs font-medium text-warm-600 mb-1.5 block">
                      Item Name *
                    </label>
                    <input
                      type="text"
                      value={editItem.name || ""}
                      onChange={(e) =>
                        setEditItem((prev) => prev && { ...prev, name: e.target.value })
                      }
                      placeholder="e.g. Margherita Pizza"
                      className="w-full px-4 py-2.5 bg-warm-50 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:bg-white transition-all border border-warm-200"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs font-medium text-warm-600 mb-1.5 block">
                        Price (₹) *
                      </label>
                      <input
                        type="number"
                        value={editItem.price || ""}
                        onChange={(e) =>
                          setEditItem((prev) =>
                            prev && { ...prev, price: parseInt(e.target.value) || 0 }
                          )
                        }
                        className="w-full px-4 py-2.5 bg-warm-50 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:bg-white transition-all border border-warm-200"
                      />
                    </div>
                    <div>
                      <label className="text-xs font-medium text-warm-600 mb-1.5 block">
                        Category
                      </label>
                      <div className="relative">
                        <select
                          value={editItem.category || "Veg Pizza"}
                          onChange={(e) =>
                            setEditItem((prev) =>
                              prev && { ...prev, category: e.target.value }
                            )
                          }
                          className="w-full px-4 py-2.5 bg-warm-50 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:bg-white transition-all border border-warm-200 appearance-none cursor-pointer"
                        >
                          {["Veg Pizza", "Non-Veg Pizza", "Burgers", "Sides", "Beverages", "Desserts"].map(
                            (c) => (
                              <option key={c} value={c}>
                                {c}
                              </option>
                            )
                          )}
                        </select>
                        <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-warm-400 pointer-events-none" />
                      </div>
                    </div>
                  </div>

                  <div>
                    <label className="text-xs font-medium text-warm-600 mb-1.5 block">
                      Image URL
                    </label>
                    <input
                      type="text"
                      value={editItem.imageUrl || ""}
                      onChange={(e) =>
                        setEditItem((prev) => prev && { ...prev, imageUrl: e.target.value })
                      }
                      placeholder="https://..."
                      className="w-full px-4 py-2.5 bg-warm-50 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:bg-white transition-all border border-warm-200"
                    />
                  </div>

                  <div className="flex items-center gap-4">
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={editItem.isVeg ?? true}
                        onChange={(e) =>
                          setEditItem((prev) =>
                            prev && { ...prev, isVeg: e.target.checked }
                          )
                        }
                        className="w-4 h-4 rounded accent-veg cursor-pointer"
                      />
                      <span className="text-sm text-warm-700">Vegetarian</span>
                    </label>

                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={editItem.isBestSeller ?? false}
                        onChange={(e) =>
                          setEditItem((prev) =>
                            prev && { ...prev, isBestSeller: e.target.checked }
                          )
                        }
                        className="w-4 h-4 rounded accent-accent-orange cursor-pointer"
                      />
                      <span className="text-sm text-warm-700">Best Seller</span>
                    </label>
                  </div>
                </div>

                {/* Modal Footer */}
                <div className="p-5 border-t border-warm-200/50 flex items-center justify-end gap-3">
                  <button
                    onClick={() => setEditItem(null)}
                    className="px-5 py-2.5 rounded-xl text-sm font-medium text-warm-600 hover:bg-warm-100 transition-colors cursor-pointer"
                  >
                    Cancel
                  </button>
                  <motion.button
                    onClick={handleSave}
                    disabled={saving || !editItem.name}
                    className="flex items-center gap-2 bg-primary text-white px-6 py-2.5 rounded-xl text-sm font-semibold hover:bg-[#cc1530] transition-colors cursor-pointer disabled:opacity-70"
                    whileTap={{ scale: saving ? 1 : 0.95 }}
                  >
                    {saving ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        Saving...
                      </>
                    ) : (
                      <>
                        <Save className="w-4 h-4" />
                        {editItem.isNew ? "Add Item" : "Save Changes"}
                      </>
                    )}
                  </motion.button>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
