"use client";

import { motion } from "framer-motion";
import {
  ShoppingBag,
  DollarSign,
  Users,
  TrendingUp,
  Clock,
  Package,
  CheckCircle2,
  XCircle,
  ArrowUpRight,
} from "lucide-react";
import Link from "next/link";

// Mock dashboard data
const STATS = [
  {
    title: "Today's Orders",
    value: "24",
    change: "+12%",
    positive: true,
    icon: ShoppingBag,
    color: "bg-blue-500/10 text-blue-600",
  },
  {
    title: "Today's Revenue",
    value: "₹12,480",
    change: "+8%",
    positive: true,
    icon: DollarSign,
    color: "bg-green-500/10 text-green-600",
  },
  {
    title: "Avg Order Value",
    value: "₹520",
    change: "+3%",
    positive: true,
    icon: TrendingUp,
    color: "bg-purple-500/10 text-purple-600",
  },
  {
    title: "New Customers",
    value: "8",
    change: "-2%",
    positive: false,
    icon: Users,
    color: "bg-orange-500/10 text-orange-600",
  },
];

const RECENT_ORDERS = [
  { id: "ORD-000024", customer: "Rahul S.", items: 3, total: 899, status: "PREPARING", time: "2 min ago" },
  { id: "ORD-000023", customer: "Priya M.", items: 2, total: 549, status: "OUT_FOR_DELIVERY", time: "15 min ago" },
  { id: "ORD-000022", customer: "Amit K.", items: 4, total: 1299, status: "DELIVERED", time: "28 min ago" },
  { id: "ORD-000021", customer: "Sneha G.", items: 1, total: 299, status: "DELIVERED", time: "45 min ago" },
  { id: "ORD-000020", customer: "Vikram R.", items: 5, total: 1599, status: "CANCELLED", time: "1 hr ago" },
];

const STATUS_CONFIG: Record<string, { label: string; class: string; icon: typeof Clock }> = {
  PENDING: { label: "Pending", class: "bg-yellow-100 text-yellow-700", icon: Clock },
  CONFIRMED: { label: "Confirmed", class: "bg-blue-100 text-blue-700", icon: Package },
  PREPARING: { label: "Preparing", class: "bg-orange-100 text-orange-700", icon: Clock },
  OUT_FOR_DELIVERY: { label: "Out for Delivery", class: "bg-purple-100 text-purple-700", icon: Package },
  DELIVERED: { label: "Delivered", class: "bg-green-100 text-green-700", icon: CheckCircle2 },
  CANCELLED: { label: "Cancelled", class: "bg-red-100 text-red-700", icon: XCircle },
};

const TOP_ITEMS = [
  { name: "Margherita Classica", orders: 145, revenue: "₹43,355" },
  { name: "Pepperoni Overload", orders: 112, revenue: "₹50,288" },
  { name: "Paneer Tikka Pizza", orders: 98, revenue: "₹41,958" },
  { name: "BBQ Chicken Supreme", orders: 87, revenue: "₹43,413" },
  { name: "Choco Lava Cake", orders: 76, revenue: "₹13,604" },
];

export default function AdminDashboard() {
  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-bold text-warm-900">Dashboard</h1>
        <p className="text-warm-500 text-sm mt-1">
          Welcome back! Here&apos;s what&apos;s happening today.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {STATS.map((stat, i) => (
          <motion.div
            key={stat.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="bg-white rounded-2xl p-5 border border-warm-200/60"
            style={{ boxShadow: "var(--shadow-card)" }}
          >
            <div className="flex items-center justify-between mb-3">
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${stat.color}`}>
                <stat.icon className="w-5 h-5" />
              </div>
              <span
                className={`text-xs font-semibold px-2 py-1 rounded-full ${
                  stat.positive
                    ? "bg-green-50 text-green-600"
                    : "bg-red-50 text-red-600"
                }`}
              >
                {stat.change}
              </span>
            </div>
            <p className="text-2xl font-bold text-warm-900">{stat.value}</p>
            <p className="text-xs text-warm-500 mt-1">{stat.title}</p>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Orders */}
        <div className="lg:col-span-2 bg-white rounded-2xl border border-warm-200/60 overflow-hidden" style={{ boxShadow: "var(--shadow-card)" }}>
          <div className="p-5 border-b border-warm-100 flex items-center justify-between">
            <h2 className="font-semibold text-warm-900">Recent Orders</h2>
            <Link
              href="/admin/orders"
              className="text-primary text-sm font-medium hover:underline flex items-center gap-1"
            >
              View All <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="divide-y divide-warm-100">
            {RECENT_ORDERS.map((order) => {
              const status = STATUS_CONFIG[order.status] || STATUS_CONFIG.PENDING;
              return (
                <div
                  key={order.id}
                  className="px-5 py-3.5 flex items-center gap-4 hover:bg-warm-50 transition-colors"
                >
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="font-semibold text-warm-800 text-sm">
                        {order.id}
                      </span>
                      <span className="text-warm-400 text-xs">{order.time}</span>
                    </div>
                    <p className="text-warm-500 text-xs mt-0.5">
                      {order.customer} • {order.items} items
                    </p>
                  </div>
                  <span
                    className={`text-xs font-medium px-2.5 py-1 rounded-full whitespace-nowrap ${status.class}`}
                  >
                    {status.label}
                  </span>
                  <span className="font-semibold text-warm-800 text-sm">
                    ₹{order.total}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Top Selling Items */}
        <div className="bg-white rounded-2xl border border-warm-200/60 overflow-hidden" style={{ boxShadow: "var(--shadow-card)" }}>
          <div className="p-5 border-b border-warm-100">
            <h2 className="font-semibold text-warm-900">Top Selling Items</h2>
            <p className="text-xs text-warm-500 mt-0.5">This month</p>
          </div>

          <div className="divide-y divide-warm-100">
            {TOP_ITEMS.map((item, i) => (
              <div key={item.name} className="px-5 py-3.5 flex items-center gap-3">
                <span className="w-6 h-6 rounded-full bg-warm-100 flex items-center justify-center text-xs font-bold text-warm-600">
                  {i + 1}
                </span>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-warm-800 truncate">
                    {item.name}
                  </p>
                  <p className="text-xs text-warm-500">{item.orders} orders</p>
                </div>
                <span className="text-sm font-semibold text-warm-700">
                  {item.revenue}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
