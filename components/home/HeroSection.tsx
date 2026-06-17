"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { Search, MapPin, SlidersHorizontal } from "lucide-react";

const TABS = [
  { id: "sale", label: "ყიდვა", color: "#16A34A" },
  { id: "rent", label: "ქირა", color: "#2563EB" },
  { id: "daily", label: "დღიური", color: "#7C3AED" },
  { id: "commercial", label: "კომერციული", color: "#D97706" },
  { id: "land", label: "მიწა", color: "#DC2626" },
];

const STATS = [
  { label: "აქტიური განცხადება", value: "45,000+" },
  { label: "სააგენტო", value: "800+" },
  { label: "ყოველდღიური ვიზიტი", value: "120,000+" },
];

const QUICK = ["თბილისი", "ბათუმი", "2-3 ოთახი", "50-100 მ²", "$50k - $150k"];

export function HeroSection() {
  const [activeTab, setActiveTab] = useState("sale");
  const [query, setQuery] = useState("");

  return (
    <section className="relative min-h-[88vh] flex items-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-[#0F172A] via-[#111827] to-[#0F2417]" />
        <motion.div
          className="absolute top-20 left-[10%] w-96 h-96 rounded-full bg-[#16A34A]/25 blur-3xl"
          animate={{ x: [0, 30, 0], y: [0, -20, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute bottom-16 right-[12%] w-80 h-80 rounded-full bg-[#2563EB]/20 blur-3xl"
          animate={{ x: [0, -25, 0], y: [0, 20, 0] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute top-1/2 left-1/3 w-64 h-64 rounded-full bg-[#F59E0B]/15 blur-3xl"
          animate={{ scale: [1, 1.25, 1] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        />
        <div
          className="absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 text-white/90 px-4 py-2 rounded-full text-sm font-medium mb-8"
          >
            <span className="w-2 h-2 bg-[#22C55E] rounded-full animate-pulse" />
            საქართველოს #1 უძრავი ქონების პლატფორმა
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-[1.05] tracking-tight mb-6"
          >
            იპოვე შენი
            <span className="block bg-gradient-to-r from-[#22C55E] to-[#16A34A] bg-clip-text text-transparent">
              ახალი სახლი
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg md:text-xl text-white/70 mb-10 max-w-2xl mx-auto"
          >
            45,000+ განცხადება · გამჭვირვალე ფასები · სანდო სააგენტოები
          </motion.p>

          {/* Search widget */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-2 shadow-2xl"
          >
            <div className="flex gap-1 mb-2 bg-white/10 rounded-2xl p-1">
              {TABS.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex-1 py-2.5 px-2 sm:px-4 rounded-xl text-xs sm:text-sm font-semibold transition-colors relative ${
                    activeTab === tab.id
                      ? "text-white"
                      : "text-white/60 hover:text-white/80"
                  }`}
                >
                  {activeTab === tab.id && (
                    <motion.div
                      layoutId="activeHeroTab"
                      className="absolute inset-0 rounded-xl"
                      style={{ backgroundColor: tab.color }}
                      transition={{ type: "spring", bounce: 0.2, duration: 0.5 }}
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              ))}
            </div>

            <div className="flex gap-2">
              <div className="flex-1 flex items-center gap-3 bg-white rounded-2xl px-4 py-4">
                <MapPin className="w-5 h-5 text-[#16A34A] flex-shrink-0" />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="ქალაქი, რაიონი, ქუჩა..."
                  className="flex-1 outline-none text-gray-800 placeholder:text-gray-400 text-base bg-transparent min-w-0"
                />
              </div>
              <button className="flex items-center gap-2 bg-white rounded-2xl px-4 sm:px-5 py-4 text-gray-700 font-medium hover:bg-gray-50 transition-colors">
                <SlidersHorizontal className="w-5 h-5" />
                <span className="hidden sm:block">ფილტრი</span>
              </button>
              <button className="flex items-center gap-2 bg-gradient-to-r from-[#16A34A] to-[#22C55E] text-white rounded-2xl px-5 sm:px-8 py-4 font-bold text-base hover:shadow-lg hover:scale-[1.03] active:scale-95 transition-all shadow-[0_4px_20px_rgba(22,163,74,0.4)]">
                <Search className="w-5 h-5" />
                <span className="hidden sm:block">ძიება</span>
              </button>
            </div>

            <div className="flex flex-wrap gap-2 mt-3 px-2 pb-1">
              {QUICK.map((f) => (
                <button
                  key={f}
                  className="px-3 py-1.5 rounded-xl bg-white/15 text-white/80 text-xs font-medium hover:bg-white/25 transition-colors"
                >
                  {f}
                </button>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="flex justify-center gap-8 sm:gap-12 mt-12"
          >
            {STATS.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-2xl sm:text-3xl font-bold text-white">
                  {stat.value}
                </div>
                <div className="text-white/50 text-xs sm:text-sm mt-1">
                  {stat.label}
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
