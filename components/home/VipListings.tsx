"use client";

import { motion } from "motion/react";
import { Rocket, ArrowRight } from "lucide-react";
import { VIP_LISTINGS } from "@/lib/mock-data";
import { ListingCard } from "@/components/listings/ListingCard";

export function VipListings() {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#16A34A] to-[#22C55E] flex items-center justify-center shadow-lg shadow-[#16A34A]/25">
            <Rocket className="w-6 h-6 text-white" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-gray-900">VIP+ განცხადებები</h2>
            <p className="text-gray-500 text-sm">გამორჩეული შეთავაზებები</p>
          </div>
        </div>
        <a href="#" className="flex items-center gap-2 text-[#16A34A] font-semibold hover:text-[#15803D] transition-colors text-sm">
          ყველას ნახვა
          <ArrowRight className="w-4 h-4" />
        </a>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {VIP_LISTINGS.map((listing, i) => (
          <motion.div
            key={listing.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: (i % 4) * 0.06, duration: 0.4 }}
          >
            <ListingCard listing={listing} />
          </motion.div>
        ))}
      </div>
    </section>
  );
}
