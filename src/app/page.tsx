"use client";

import React, { useState, useEffect } from "react";
import { motion, type Variants } from "framer-motion";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import {
  ShoppingCart,
  TrendingUp,
  TrendingDown,
  DollarSign,
  Users,
  Package,
  AlertTriangle,
  ArrowRight,
  Clock,
  Eye,
  CreditCard,
  Zap,
  Bell,
  Settings,
  Search,
  BarChart3,
  ArrowUpRight,
  RefreshCw,
  ShoppingBag,
  Target,
  Filter,
  MoreHorizontal,
} from "lucide-react";

// ─── Dummy Data ────────────────────────────────────────────────────────────────

const stockOutPredictions = [
  { sku: "WH-1004", product: "Wireless Earbuds Pro", currentStock: 23, dailySales: 18, daysLeft: 1, urgency: "critical", category: "Electronics" },
  { sku: "AP-2201", product: "Organic Matcha Powder 250g", currentStock: 45, dailySales: 12, daysLeft: 3, urgency: "high", category: "Food & Bev" },
  { sku: "HM-3340", product: "Smart LED Light Strip 5m", currentStock: 67, dailySales: 9, daysLeft: 7, urgency: "medium", category: "Home" },
  { sku: "CL-4455", product: "Premium Yoga Leggings", currentStock: 89, dailySales: 8, daysLeft: 11, urgency: "low", category: "Apparel" },
  { sku: "TC-5512", product: "USB-C Hub 7-in-1", currentStock: 31, dailySales: 14, daysLeft: 2, urgency: "critical", category: "Electronics" },
  { sku: "BT-6678", product: "Bamboo Water Bottle 750ml", currentStock: 112, dailySales: 6, daysLeft: 18, urgency: "low", category: "Lifestyle" },
];

const stockOutChartData = [
  { name: "Earbuds Pro", days: 1, stock: 23, fill: "#ef4444" },
  { name: "USB-C Hub", days: 2, stock: 31, fill: "#ef4444" },
  { name: "Matcha Powder", days: 3, stock: 45, fill: "#f59e0b" },
  { name: "LED Strip", days: 7, stock: 67, fill: "#7c3aed" },
  { name: "Yoga Leggings", days: 11, stock: 89, fill: "#6366f1" },
  { name: "Water Bottle", days: 18, stock: 112, fill: "#22c55e" },
];

const hourlyOrders = [
  { hour: "6AM", orders: 12 }, { hour: "7AM", orders: 28 }, { hour: "8AM", orders: 45 },
  { hour: "9AM", orders: 78 }, { hour: "10AM", orders: 92 }, { hour: "11AM", orders: 105 },
  { hour: "12PM", orders: 134 }, { hour: "1PM", orders: 118 }, { hour: "2PM", orders: 98 },
  { hour: "3PM", orders: 112 }, { hour: "4PM", orders: 125 }, { hour: "5PM", orders: 140 },
  { hour: "6PM", orders: 156 }, { hour: "7PM", orders: 148 }, { hour: "8PM", orders: 167 },
  { hour: "9PM", orders: 189 }, { hour: "10PM", orders: 172 }, { hour: "11PM", orders: 98 },
];

const funnelData = [
  { stage: "Sessions", value: 24860, rate: 100 },
  { stage: "Product Views", value: 18200, rate: 73.2 },
  { stage: "Add to Cart", value: 6420, rate: 25.8 },
  { stage: "Checkout", value: 3890, rate: 15.6 },
  { stage: "Completed", value: 2710, rate: 10.9 },
];

const recoveryChannels = [
  { name: "Email Drip", value: 42, color: "#7c3aed" },
  { name: "Push Notification", value: 28, color: "#6366f1" },
  { name: "SMS Reminder", value: 18, color: "#a78bfa" },
  { name: "Retargeting Ad", value: 12, color: "#c4b5fd" },
];

const topProducts = [
  { rank: 1, name: "Wireless Earbuds Pro", revenue: "$34,280", units: 1420, change: "+22%" },
  { rank: 2, name: "USB-C Hub 7-in-1", revenue: "$28,950", units: 965, change: "+18%" },
  { rank: 3, name: "Smart LED Light Strip", revenue: "$19,440", units: 648, change: "+7%" },
  { rank: 4, name: "Premium Yoga Leggings", revenue: "$16,720", units: 418, change: "-3%" },
  { rank: 5, name: "Organic Matcha Powder", revenue: "$12,380", units: 824, change: "+31%" },
];

// ─── Animation Variants ────────────────────────────────────────────────────────

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.07, delayChildren: 0.1 },
  },
} as const satisfies Variants;

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: "easeOut" as const },
  },
} as const satisfies Variants;

const slideUp = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" as const },
  },
} as const satisfies Variants;

// ─── Helper Components ─────────────────────────────────────────────────────────

function UrgencyBadge({ urgency }: { urgency: string }) {
  const map: Record<string, string> = {
    critical: "badge-danger",
    high: "badge-warning",
    medium: "badge-info",
    low: "badge-success",
  };
  return (
    <span className={`${map[urgency]} px-2.5 py-1 rounded-full text-[11px] font-semibold capitalize`}>
      {urgency}
    </span>
  );
}

function CustomBarTooltip({ active, payload, label }: { active?: boolean; payload?: Array<{ value: number }>; label?: string }) {
  if (!active || !payload) return null;
  return (
    <div className="premium-card px-4 py-3 !rounded-xl !shadow-lg text-sm">
      <p className="font-semibold text-[#0f172a]">{label}</p>
      <p className="text-[#7c3aed] font-mono mt-0.5">
        {payload[0].value} days until stockout
      </p>
    </div>
  );
}

// ─── Main Dashboard ────────────────────────────────────────────────────────────

export default function EcommerceDashboard() {
  const [liveOrders, setLiveOrders] = useState(47);
  const [currentTime, setCurrentTime] = useState("");

  useEffect(() => {
    const timer = setInterval(() => {
      setLiveOrders(Math.floor(38 + Math.random() * 24));
      setCurrentTime(
        new Date().toLocaleTimeString("en-US", {
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: true,
        })
      );
    }, 1500);
    setCurrentTime(
      new Date().toLocaleTimeString("en-US", {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: true,
      })
    );
    return () => clearInterval(timer);
  }, []);

  const kpis = [
    {
      label: "Revenue Today",
      value: "$48,290",
      sub: "vs $41,230 yesterday",
      icon: DollarSign,
      trend: "+17.1%",
      trendUp: true,
      color: "#7c3aed",
    },
    {
      label: "Orders Today",
      value: "1,247",
      sub: "Avg. order $38.72",
      icon: ShoppingCart,
      trend: "+12.4%",
      trendUp: true,
      color: "#6366f1",
    },
    {
      label: "Active Shoppers",
      value: "3,891",
      sub: "On-site right now",
      icon: Users,
      trend: "+8.2%",
      trendUp: true,
      color: "#8b5cf6",
    },
    {
      label: "Conversion Rate",
      value: "4.32%",
      sub: "Target: 4.0%",
      icon: Target,
      trend: "+0.28%",
      trendUp: true,
      color: "#7c3aed",
    },
  ];

  return (
    <div className="min-h-screen mesh-light dot-pattern">
      {/* ── Header ─────────────────────────────────────────────────── */}
      <motion.header
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="sticky top-0 z-50 border-b border-[#e2e8f0] bg-white/70 backdrop-blur-xl"
      >
        <div className="max-w-[1600px] mx-auto px-6 py-3.5 flex items-center justify-between">
          <div className="flex items-center gap-3.5">
            <div className="relative">
              <div className="w-10 h-10 rounded-2xl gradient-purple flex items-center justify-center shadow-lg shadow-purple-200">
                <ShoppingBag className="w-5 h-5 text-white" />
              </div>
            </div>
            <div>
              <h1 className="text-lg font-bold tracking-tight text-[#0f172a]">
                <span className="text-[#7c3aed]">OmniCart</span>{" "}
                <span className="text-[#94a3b8] font-medium">Metrics</span>
              </h1>
              <p className="text-[10px] tracking-[0.18em] text-[#94a3b8] uppercase font-semibold">
                Powered by Start Daily HQ
              </p>
            </div>
          </div>

          <div className="hidden md:flex items-center gap-4">
            <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-[#f8fafc] border border-[#e2e8f0]">
              <Search className="w-4 h-4 text-[#94a3b8]" />
              <span className="text-sm text-[#94a3b8]">Search products...</span>
              <kbd className="text-[10px] px-1.5 py-0.5 rounded bg-white border border-[#e2e8f0] text-[#94a3b8] font-mono">⌘K</kbd>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {/* Live Orders Per Minute Ticker */}
            <div className="hidden sm:flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#f5f3ff] border border-[#ede9fe]">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#7c3aed] opacity-60" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#7c3aed]" />
              </span>
              <span className="text-sm font-bold text-[#7c3aed] font-mono tabular-nums min-w-[2ch] text-center count-animate" key={liveOrders}>
                {liveOrders}
              </span>
              <span className="text-xs text-[#7c3aed]/70">orders/min</span>
            </div>
            <span className="hidden md:block text-xs font-mono text-[#94a3b8]">{currentTime || "--:--:--"}</span>
            <button className="relative p-2 rounded-xl hover:bg-[#f1f5f9] transition-colors">
              <Bell className="w-5 h-5 text-[#94a3b8]" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-[#7c3aed] rounded-full" />
            </button>
            <button className="p-2 rounded-xl hover:bg-[#f1f5f9] transition-colors">
              <Settings className="w-5 h-5 text-[#94a3b8]" />
            </button>
            <div className="w-9 h-9 rounded-xl gradient-purple flex items-center justify-center text-sm font-bold text-white shadow-md shadow-purple-200">
              SD
            </div>
          </div>
        </div>
      </motion.header>

      {/* ── Main Content ───────────────────────────────────────────── */}
      <main className="max-w-[1600px] mx-auto px-6 py-8">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="space-y-6"
        >
          {/* KPI Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {kpis.map((kpi, i) => (
              <motion.div key={i} variants={itemVariants} className="premium-card p-5 group">
                <div className="flex items-start justify-between mb-3">
                  <div
                    className="w-11 h-11 rounded-2xl flex items-center justify-center"
                    style={{ background: `${kpi.color}12` }}
                  >
                    <kpi.icon className="w-5 h-5" style={{ color: kpi.color }} />
                  </div>
                  <div className={`flex items-center gap-1 text-xs font-semibold ${kpi.trendUp ? "text-emerald-600" : "text-red-500"}`}>
                    {kpi.trendUp ? <TrendingUp className="w-3.5 h-3.5" /> : <TrendingDown className="w-3.5 h-3.5" />}
                    <span>{kpi.trend}</span>
                  </div>
                </div>
                <p className="text-xs text-[#94a3b8] font-medium mb-0.5">{kpi.label}</p>
                <p className="text-[1.65rem] font-bold font-mono tracking-tight text-[#0f172a]">{kpi.value}</p>
                <p className="text-[11px] text-[#94a3b8] mt-1">{kpi.sub}</p>
              </motion.div>
            ))}
          </div>

          {/* Charts Row: Stockout Predictions + Hourly Orders */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Stock-out Bar Chart */}
            <motion.div variants={slideUp} className="premium-card p-6 lg:col-span-2">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="text-base font-semibold text-[#0f172a] flex items-center gap-2">
                    <AlertTriangle className="w-4 h-4 text-[#f59e0b]" />
                    AI Predictive Stock-out Warnings
                  </h2>
                  <p className="text-xs text-[#94a3b8] mt-1">Estimated days until zero inventory — by SKU</p>
                </div>
                <div className="flex items-center gap-2">
                  <button className="text-xs px-3 py-1.5 rounded-lg bg-[#f5f3ff] text-[#7c3aed] font-medium border border-[#ede9fe] hover:bg-[#ede9fe] transition-colors">
                    <Filter className="w-3 h-3 inline mr-1" />
                    Filter
                  </button>
                </div>
              </div>
              <ResponsiveContainer width="100%" height={260}>
                <BarChart data={stockOutChartData} margin={{ top: 0, right: 10, left: -10, bottom: 0 }} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" horizontal={false} />
                  <XAxis type="number" stroke="#cbd5e1" fontSize={11} tickLine={false} axisLine={false} unit=" days" />
                  <YAxis dataKey="name" type="category" stroke="#94a3b8" fontSize={11} tickLine={false} axisLine={false} width={110} />
                  <Tooltip content={<CustomBarTooltip />} />
                  <Bar dataKey="days" radius={[0, 8, 8, 0]} barSize={20}>
                    {stockOutChartData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.fill} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </motion.div>

            {/* Hourly Orders Line */}
            <motion.div variants={slideUp} className="premium-card p-6 flex flex-col">
              <div className="flex items-center justify-between mb-1">
                <h2 className="text-base font-semibold text-[#0f172a] flex items-center gap-2">
                  <Zap className="w-4 h-4 text-[#7c3aed]" />
                  Order Velocity
                </h2>
                <span className="text-xs px-2 py-1 rounded-md bg-[#f5f3ff] text-[#7c3aed] font-medium">Today</span>
              </div>
              <p className="text-xs text-[#94a3b8] mb-4">Peak: 189 orders at 9PM</p>
              <div className="flex-1 min-h-0">
                <ResponsiveContainer width="100%" height={180}>
                  <LineChart data={hourlyOrders} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
                    <defs>
                      <linearGradient id="gradLine" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#7c3aed" stopOpacity={0.15} />
                        <stop offset="100%" stopColor="#7c3aed" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
                    <XAxis dataKey="hour" stroke="#cbd5e1" fontSize={10} tickLine={false} axisLine={false} interval={2} />
                    <YAxis stroke="#cbd5e1" fontSize={10} tickLine={false} axisLine={false} />
                    <Line type="monotone" dataKey="orders" stroke="#7c3aed" strokeWidth={2.5} dot={false} fill="url(#gradLine)" />
                  </LineChart>
                </ResponsiveContainer>
              </div>
              {/* Mini stats */}
              <div className="grid grid-cols-3 gap-3 mt-4 pt-4 border-t border-[#f1f5f9]">
                <div>
                  <p className="text-[10px] text-[#94a3b8] uppercase tracking-wide">Avg / Hour</p>
                  <p className="text-base font-bold font-mono text-[#7c3aed]">108</p>
                </div>
                <div>
                  <p className="text-[10px] text-[#94a3b8] uppercase tracking-wide">Peak Hour</p>
                  <p className="text-base font-bold font-mono text-[#0f172a]">9 PM</p>
                </div>
                <div>
                  <p className="text-[10px] text-[#94a3b8] uppercase tracking-wide">Total</p>
                  <p className="text-base font-bold font-mono text-[#0f172a]">1,945</p>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Cart Abandonment Recovery Funnel + Recovery Channels */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Funnel */}
            <motion.div variants={slideUp} className="premium-card p-6 lg:col-span-2">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="text-base font-semibold text-[#0f172a] flex items-center gap-2">
                    <Eye className="w-4 h-4 text-[#6366f1]" />
                    Cart Abandonment Recovery Funnel
                  </h2>
                  <p className="text-xs text-[#94a3b8] mt-1">Last 7 days — Conversion flow analysis</p>
                </div>
                <div className="flex items-center gap-2 text-xs">
                  <span className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#dcfce7] text-[#15803d] font-medium">
                    <RefreshCw className="w-3 h-3" />
                    342 carts recovered ($12,480)
                  </span>
                </div>
              </div>
              {/* Funnel Steps */}
              <div className="flex items-end gap-1 justify-between">
                {funnelData.map((step, i) => {
                  const maxHeight = 180;
                  const barHeight = Math.max(40, (step.rate / 100) * maxHeight);
                  const isLast = i === funnelData.length - 1;
                  return (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, scaleY: 0 }}
                      animate={{ opacity: 1, scaleY: 1 }}
                      transition={{ delay: 0.3 + i * 0.1, duration: 0.5 }}
                      style={{ originY: 1 }}
                      className="flex-1 flex flex-col items-center gap-2"
                    >
                      <div className="text-center">
                        <p className="text-sm font-bold font-mono text-[#0f172a]">{step.value.toLocaleString()}</p>
                        <p className="text-[10px] text-[#94a3b8] font-medium">{step.rate}%</p>
                      </div>
                      <div
                        className="w-full rounded-t-xl transition-all relative"
                        style={{
                          height: `${barHeight}px`,
                          background: isLast
                            ? "linear-gradient(180deg, #22c55e, #16a34a)"
                            : `linear-gradient(180deg, ${i === 0 ? "#7c3aed" : i === 1 ? "#6366f1" : i === 2 ? "#818cf8" : "#a78bfa"}, ${i === 0 ? "#6d28d9" : i === 1 ? "#4f46e5" : i === 2 ? "#6366f1" : "#7c3aed"})`,
                          opacity: isLast ? 1 : 0.7 + (i * 0.075),
                        }}
                      >
                        {i < funnelData.length - 1 && (
                          <div className="absolute -right-3 top-1/2 -translate-y-1/2 z-10">
                            <ArrowRight className="w-4 h-4 text-[#cbd5e1]" />
                          </div>
                        )}
                      </div>
                      <p className="text-[11px] font-medium text-[#64748b] text-center">{step.stage}</p>
                    </motion.div>
                  );
                })}
              </div>
              {/* Drop-off summary */}
              <div className="mt-5 pt-4 border-t border-[#f1f5f9] grid grid-cols-3 gap-4">
                <div className="text-center">
                  <p className="text-[10px] text-[#94a3b8] uppercase tracking-wider">Cart Abandonment Rate</p>
                  <p className="text-xl font-bold font-mono text-[#ef4444] mt-1">57.7%</p>
                </div>
                <div className="text-center">
                  <p className="text-[10px] text-[#94a3b8] uppercase tracking-wider">Revenue at Risk</p>
                  <p className="text-xl font-bold font-mono text-[#f59e0b] mt-1">$98,420</p>
                </div>
                <div className="text-center">
                  <p className="text-[10px] text-[#94a3b8] uppercase tracking-wider">Recovery Rate</p>
                  <p className="text-xl font-bold font-mono text-[#22c55e] mt-1">12.7%</p>
                </div>
              </div>
            </motion.div>

            {/* Recovery Channels Pie */}
            <motion.div variants={slideUp} className="premium-card p-6 flex flex-col">
              <h2 className="text-base font-semibold text-[#0f172a] flex items-center gap-2 mb-1">
                <CreditCard className="w-4 h-4 text-[#7c3aed]" />
                Recovery Channels
              </h2>
              <p className="text-xs text-[#94a3b8] mb-4">Contribution to cart recovery</p>
              <div className="flex-1 flex items-center justify-center min-h-0">
                <ResponsiveContainer width="100%" height={180}>
                  <PieChart>
                    <Pie
                      data={recoveryChannels}
                      cx="50%"
                      cy="50%"
                      innerRadius={50}
                      outerRadius={80}
                      paddingAngle={4}
                      dataKey="value"
                      strokeWidth={0}
                    >
                      {recoveryChannels.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                  </PieChart>
                </ResponsiveContainer>
              </div>
              {/* Legend */}
              <div className="space-y-2 mt-4 pt-4 border-t border-[#f1f5f9]">
                {recoveryChannels.map((channel, i) => (
                  <div key={i} className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="w-3 h-3 rounded-full" style={{ backgroundColor: channel.color }} />
                      <span className="text-xs text-[#64748b]">{channel.name}</span>
                    </div>
                    <span className="text-xs font-bold font-mono text-[#0f172a]">{channel.value}%</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Stock-out Table + Top Products */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Stock-out Prediction Table */}
            <motion.div variants={slideUp} className="premium-card overflow-hidden">
              <div className="p-6 pb-3 flex items-center justify-between">
                <div>
                  <h2 className="text-base font-semibold text-[#0f172a] flex items-center gap-2">
                    <Package className="w-4 h-4 text-[#f59e0b]" />
                    Inventory Watchlist
                  </h2>
                  <p className="text-xs text-[#94a3b8] mt-0.5">AI-predicted stock depletion timeline</p>
                </div>
                <button className="p-1.5 rounded-lg hover:bg-[#f1f5f9] transition-colors">
                  <MoreHorizontal className="w-4 h-4 text-[#94a3b8]" />
                </button>
              </div>
              <div className="overflow-x-auto custom-scrollbar">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-t border-b border-[#f1f5f9] text-[#94a3b8] text-[11px] uppercase tracking-wider">
                      <th className="text-left px-6 py-2.5 font-semibold">Product</th>
                      <th className="text-left px-4 py-2.5 font-semibold">Stock</th>
                      <th className="text-left px-4 py-2.5 font-semibold">Days Left</th>
                      <th className="text-left px-4 py-2.5 font-semibold">Urgency</th>
                    </tr>
                  </thead>
                  <tbody>
                    {stockOutPredictions.map((item, i) => (
                      <motion.tr
                        key={item.sku}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.5 + i * 0.06 }}
                        className="border-b border-[#f8fafc] hover:bg-[#faf5ff] transition-colors cursor-pointer"
                      >
                        <td className="px-6 py-3">
                          <p className="font-medium text-[#0f172a] text-xs">{item.product}</p>
                          <p className="text-[10px] text-[#94a3b8] font-mono">{item.sku} · {item.category}</p>
                        </td>
                        <td className="px-4 py-3 font-mono text-xs text-[#64748b]">{item.currentStock}</td>
                        <td className="px-4 py-3">
                          <span className={`font-mono text-xs font-bold ${item.daysLeft <= 2 ? "text-red-500" : item.daysLeft <= 5 ? "text-amber-500" : "text-[#0f172a]"}`}>
                            {item.daysLeft}d
                          </span>
                        </td>
                        <td className="px-4 py-3">
                          <UrgencyBadge urgency={item.urgency} />
                        </td>
                      </motion.tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </motion.div>

            {/* Top Products */}
            <motion.div variants={slideUp} className="premium-card overflow-hidden">
              <div className="p-6 pb-3 flex items-center justify-between">
                <div>
                  <h2 className="text-base font-semibold text-[#0f172a] flex items-center gap-2">
                    <BarChart3 className="w-4 h-4 text-[#7c3aed]" />
                    Top Products by Revenue
                  </h2>
                  <p className="text-xs text-[#94a3b8] mt-0.5">Last 30 days — All channels</p>
                </div>
                <button className="p-1.5 rounded-lg hover:bg-[#f1f5f9] transition-colors">
                  <MoreHorizontal className="w-4 h-4 text-[#94a3b8]" />
                </button>
              </div>
              <div className="overflow-x-auto custom-scrollbar">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-t border-b border-[#f1f5f9] text-[#94a3b8] text-[11px] uppercase tracking-wider">
                      <th className="text-left px-6 py-2.5 font-semibold">#</th>
                      <th className="text-left px-4 py-2.5 font-semibold">Product</th>
                      <th className="text-left px-4 py-2.5 font-semibold">Revenue</th>
                      <th className="text-left px-4 py-2.5 font-semibold">Units</th>
                      <th className="text-left px-4 py-2.5 font-semibold">Change</th>
                    </tr>
                  </thead>
                  <tbody>
                    {topProducts.map((product, i) => (
                      <motion.tr
                        key={i}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.5 + i * 0.06 }}
                        className="border-b border-[#f8fafc] hover:bg-[#faf5ff] transition-colors cursor-pointer"
                      >
                        <td className="px-6 py-3">
                          <span className={`w-6 h-6 rounded-lg flex items-center justify-center text-[11px] font-bold ${product.rank <= 3 ? "gradient-purple text-white" : "bg-[#f1f5f9] text-[#64748b]"}`}>
                            {product.rank}
                          </span>
                        </td>
                        <td className="px-4 py-3 text-xs font-medium text-[#0f172a]">{product.name}</td>
                        <td className="px-4 py-3 font-mono text-xs font-semibold text-[#0f172a]">{product.revenue}</td>
                        <td className="px-4 py-3 font-mono text-xs text-[#64748b]">{product.units.toLocaleString()}</td>
                        <td className="px-4 py-3">
                          <span className={`flex items-center gap-0.5 text-xs font-semibold ${product.change.startsWith("+") ? "text-emerald-600" : "text-red-500"}`}>
                            {product.change.startsWith("+") ? <ArrowUpRight className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                            {product.change}
                          </span>
                        </td>
                      </motion.tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </motion.div>
          </div>

          {/* Footer */}
          <motion.footer
            variants={itemVariants}
            className="flex items-center justify-between py-6 border-t border-[#e2e8f0] text-[11px] text-[#94a3b8]"
          >
            <p>© 2025 Start Daily HQ. All rights reserved.</p>
            <div className="flex items-center gap-4">
              <span className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                All systems operational
              </span>
              <span>v3.1.0</span>
            </div>
          </motion.footer>
        </motion.div>
      </main>
    </div>
  );
}
