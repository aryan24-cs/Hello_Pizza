"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Clock,
  Package,
  CheckCircle2,
  XCircle,
  ChevronDown,
  ChevronUp,
  Search,
  Phone,
  MapPin,
  Truck,
  Store,
} from "lucide-react";

// Mock orders
const MOCK_ORDERS = [
  {
    id: "ORD-000024",
    customerName: "Rahul Sharma",
    customerPhone: "+91 98765 43210",
    orderType: "DELIVERY",
    deliveryAddress: "A-12, Connaught Place, New Delhi 110001",
    items: [
      { name: "Margherita Classica (Regular)", qty: 1, price: 299 },
      { name: "Pepperoni Overload (Large)", qty: 1, price: 549 },
      { name: "Coca-Cola 500ml", qty: 1, price: 60 },
    ],
    subtotal: 908,
    tax: 45,
    deliveryFee: 0,
    total: 953,
    status: "PREPARING",
    createdAt: "2026-04-09T12:30:00",
    prepTime: 20,
  },
  {
    id: "ORD-000023",
    customerName: "Priya Mehra",
    customerPhone: "+91 87654 32109",
    orderType: "DELIVERY",
    deliveryAddress: "B-45, Rajouri Garden, New Delhi 110027",
    items: [
      { name: "Paneer Tikka Pizza (Medium)", qty: 2, price: 429 },
    ],
    subtotal: 858,
    tax: 43,
    deliveryFee: 0,
    total: 901,
    status: "OUT_FOR_DELIVERY",
    createdAt: "2026-04-09T12:15:00",
    prepTime: 15,
  },
  {
    id: "ORD-000022",
    customerName: "Amit Kumar",
    customerPhone: "+91 76543 21098",
    orderType: "PICKUP",
    deliveryAddress: null,
    items: [
      { name: "BBQ Chicken Supreme (Large)", qty: 1, price: 599 },
      { name: "Chicken Wings (6 pcs)", qty: 1, price: 249 },
      { name: "Loaded Fries", qty: 1, price: 159 },
      { name: "Fresh Lemonade", qty: 2, price: 89 },
    ],
    subtotal: 1185,
    tax: 59,
    deliveryFee: 0,
    total: 1244,
    status: "DELIVERED",
    createdAt: "2026-04-09T11:45:00",
    prepTime: 25,
  },
  {
    id: "ORD-000021",
    customerName: "Sneha Gupta",
    customerPhone: "+91 65432 10987",
    orderType: "DELIVERY",
    deliveryAddress: "F-78, Dwarka Sector 7, New Delhi 110077",
    items: [
      { name: "Margherita Classica (Regular)", qty: 1, price: 299 },
    ],
    subtotal: 299,
    tax: 15,
    deliveryFee: 30,
    total: 344,
    status: "DELIVERED",
    createdAt: "2026-04-09T11:20:00",
    prepTime: 18,
  },
  {
    id: "ORD-000020",
    customerName: "Vikram Reddy",
    customerPhone: "+91 54321 09876",
    orderType: "DELIVERY",
    deliveryAddress: "C-23, Hauz Khas, New Delhi 110016",
    items: [
      { name: "Meat Feast (Large)", qty: 2, price: 599 },
      { name: "Garlic Bread (4 pcs)", qty: 1, price: 129 },
      { name: "Choco Lava Cake", qty: 2, price: 179 },
    ],
    subtotal: 1685,
    tax: 84,
    deliveryFee: 0,
    total: 1769,
    status: "CANCELLED",
    createdAt: "2026-04-09T10:50:00",
    prepTime: 30,
  },
];

const STATUS_OPTIONS = [
  { value: "PENDING", label: "Pending", class: "bg-yellow-100 text-yellow-700", icon: Clock },
  { value: "CONFIRMED", label: "Confirmed", class: "bg-blue-100 text-blue-700", icon: Package },
  { value: "PREPARING", label: "Preparing", class: "bg-orange-100 text-orange-700", icon: Clock },
  { value: "OUT_FOR_DELIVERY", label: "Out for Delivery", class: "bg-purple-100 text-purple-700", icon: Truck },
  { value: "DELIVERED", label: "Delivered", class: "bg-green-100 text-green-700", icon: CheckCircle2 },
  { value: "CANCELLED", label: "Cancelled", class: "bg-red-100 text-red-700", icon: XCircle },
];

const FILTER_TABS = ["All", "Active", "Completed", "Cancelled"];

export default function OrdersPage() {
  const [orders, setOrders] = useState(MOCK_ORDERS);
  const [expandedOrder, setExpandedOrder] = useState<string | null>(null);
  const [activeFilter, setActiveFilter] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredOrders = orders.filter((order) => {
    const matchesFilter =
      activeFilter === "All" ||
      (activeFilter === "Active" && ["PENDING", "CONFIRMED", "PREPARING", "OUT_FOR_DELIVERY"].includes(order.status)) ||
      (activeFilter === "Completed" && order.status === "DELIVERED") ||
      (activeFilter === "Cancelled" && order.status === "CANCELLED");

    const matchesSearch =
      !searchQuery ||
      order.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.customerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.customerPhone.includes(searchQuery);

    return matchesFilter && matchesSearch;
  });

  const updateStatus = (orderId: string, newStatus: string) => {
    setOrders((prev) =>
      prev.map((o) => (o.id === orderId ? { ...o, status: newStatus } : o))
    );
  };

  const getStatusConfig = (status: string) => {
    return STATUS_OPTIONS.find((s) => s.value === status) || STATUS_OPTIONS[0];
  };

  const formatTime = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" });
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-warm-900">Orders</h1>
          <p className="text-warm-500 text-sm mt-1">
            Manage and track all customer orders
          </p>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
        <div className="flex bg-warm-100 rounded-xl p-1">
          {FILTER_TABS.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveFilter(tab)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all cursor-pointer ${
                activeFilter === tab
                  ? "bg-white text-warm-900 shadow-sm"
                  : "text-warm-500 hover:text-warm-700"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        <div className="relative flex-1 max-w-xs">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-warm-400" />
          <input
            type="text"
            placeholder="Search orders..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-4 py-2.5 bg-white border border-warm-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all placeholder:text-warm-400"
          />
        </div>
      </div>

      {/* Orders List */}
      <div className="space-y-3">
        {filteredOrders.length === 0 ? (
          <div className="bg-white rounded-2xl p-12 text-center border border-warm-200/60">
            <ShoppingBagIcon className="w-12 h-12 text-warm-300 mx-auto mb-3" />
            <p className="font-semibold text-warm-700">No orders found</p>
            <p className="text-warm-500 text-sm mt-1">Try adjusting your filters</p>
          </div>
        ) : (
          filteredOrders.map((order) => {
            const status = getStatusConfig(order.status);
            const isExpanded = expandedOrder === order.id;

            return (
              <motion.div
                key={order.id}
                layout
                className="bg-white rounded-2xl border border-warm-200/60 overflow-hidden"
                style={{ boxShadow: "var(--shadow-card)" }}
              >
                {/* Order Header */}
                <button
                  onClick={() => setExpandedOrder(isExpanded ? null : order.id)}
                  className="w-full p-4 md:p-5 flex items-center gap-4 cursor-pointer text-left"
                >
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="font-bold text-warm-900 text-sm">
                        {order.id}
                      </span>
                      <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${status.class}`}>
                        {status.label}
                      </span>
                      {order.orderType === "PICKUP" && (
                        <span className="text-xs font-medium px-2 py-0.5 rounded bg-warm-100 text-warm-600 flex items-center gap-1">
                          <Store className="w-3 h-3" />
                          Pickup
                        </span>
                      )}
                    </div>
                    <p className="text-warm-600 text-sm mt-1">
                      {order.customerName} • {formatTime(order.createdAt)}
                    </p>
                  </div>

                  <span className="font-bold text-warm-900 text-base">
                    ₹{order.total}
                  </span>

                  {isExpanded ? (
                    <ChevronUp className="w-5 h-5 text-warm-400 flex-shrink-0" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-warm-400 flex-shrink-0" />
                  )}
                </button>

                {/* Expanded Details */}
                <AnimatePresence>
                  {isExpanded && (
                    <motion.div
                      initial={{ height: 0 }}
                      animate={{ height: "auto" }}
                      exit={{ height: 0 }}
                      className="overflow-hidden"
                    >
                      <div className="px-4 md:px-5 pb-5 space-y-4 border-t border-warm-100 pt-4">
                        {/* Customer Info */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                          <div className="flex items-center gap-2 text-sm text-warm-600">
                            <Phone className="w-4 h-4 text-warm-400" />
                            {order.customerPhone}
                          </div>
                          {order.deliveryAddress && (
                            <div className="flex items-start gap-2 text-sm text-warm-600">
                              <MapPin className="w-4 h-4 text-warm-400 flex-shrink-0 mt-0.5" />
                              {order.deliveryAddress}
                            </div>
                          )}
                        </div>

                        {/* Items */}
                        <div className="bg-warm-50 rounded-xl p-4">
                          <h4 className="text-xs font-semibold text-warm-500 uppercase tracking-wider mb-3">
                            Items Ordered
                          </h4>
                          <div className="space-y-2">
                            {order.items.map((item, idx) => (
                              <div key={idx} className="flex justify-between text-sm">
                                <span className="text-warm-700">
                                  {item.qty}x {item.name}
                                </span>
                                <span className="font-medium text-warm-800">
                                  ₹{item.price * item.qty}
                                </span>
                              </div>
                            ))}
                            <div className="border-t border-warm-200 mt-2 pt-2 space-y-1">
                              <div className="flex justify-between text-xs text-warm-500">
                                <span>Subtotal</span>
                                <span>₹{order.subtotal}</span>
                              </div>
                              <div className="flex justify-between text-xs text-warm-500">
                                <span>Tax</span>
                                <span>₹{order.tax}</span>
                              </div>
                              {order.deliveryFee > 0 && (
                                <div className="flex justify-between text-xs text-warm-500">
                                  <span>Delivery</span>
                                  <span>₹{order.deliveryFee}</span>
                                </div>
                              )}
                              <div className="flex justify-between text-sm font-bold text-warm-900 pt-1">
                                <span>Total</span>
                                <span>₹{order.total}</span>
                              </div>
                            </div>
                          </div>
                        </div>

                        {/* Status Update */}
                        {!["DELIVERED", "CANCELLED"].includes(order.status) && (
                          <div>
                            <h4 className="text-xs font-semibold text-warm-500 uppercase tracking-wider mb-2">
                              Update Status
                            </h4>
                            <div className="flex flex-wrap gap-2">
                              {STATUS_OPTIONS.filter(
                                (s) => !["PENDING"].includes(s.value)
                              ).map((s) => (
                                <button
                                  key={s.value}
                                  onClick={() => updateStatus(order.id, s.value)}
                                  disabled={s.value === order.status}
                                  className={`text-xs font-medium px-3 py-1.5 rounded-lg border transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed ${
                                    s.value === order.status
                                      ? `${s.class} border-transparent`
                                      : "border-warm-200 text-warm-600 hover:bg-warm-100"
                                  }`}
                                >
                                  {s.label}
                                </button>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })
        )}
      </div>
    </div>
  );
}

// Simple icon component to avoid import issues
function ShoppingBagIcon({ className }: { className?: string }) {
  return <Package className={className} />;
}
