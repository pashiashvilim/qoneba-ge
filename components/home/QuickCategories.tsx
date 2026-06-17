"use client";

import { motion } from "motion/react";
import { Building2, Home, Trees, Store, Briefcase, KeyRound, CalendarDays, Hammer } from "lucide-react";

const CATEGORIES = [
  { icon: Building2, label: "ბინები იყიდება", color: "#16A34A" },
  { icon: KeyRound, label: "ბინები ქირავდება", color: "#2563EB" },
  { icon: Home, label: "სახლები", color: "#D97706" },
  { icon: Store, label: "კომერციული", color: "#7C3AED" },
  { icon: Trees, label: "მიწის ნაკვეთები", color: "#059669" },
  { icon: CalendarDays, label: "დღიურად", color: "#DB2777" },
  { icon: Hammer, label: "ახალი პროექტები", color: "#0891B2" },
  { icon: Briefcase, label: "ოფისები", color: "#CA8A04" },
];

export function QuickCategories() {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3">
        {CATEGORIES.map((cat, i) => (
          <motion.button
            key={cat.label}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.05, duration: 0.4 }}
            whileHover={{ y: -3 }}
            className="flex flex-col items-center gap-3 p-4 bg-white rounded-2xl border border-gray-100 hover:border-gray-200 hover:shadow-lg transition-all group"
          >
            <div
              className="w-12 h-12 rounded-xl flex items-center justify-center transition-transform group-hover:scale-110"
              style={{ backgroundColor: `${cat.color}12` }}
            >
              <cat.icon className="w-6 h-6" style={{ color: cat.color }} />
            </div>
            <span className="text-xs font-medium text-gray-600 text-center leading-tight">
              {cat.label}
            </span>
          </motion.button>
        ))}
      </div>
    </section>
  );
}
