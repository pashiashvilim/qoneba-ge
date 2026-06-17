"use client";

import { motion } from "motion/react";
import Image from "next/image";
import { Crown, Eye, Phone, Heart, ArrowRight, Maximize2, BedDouble, Layers } from "lucide-react";
import { ELITE_LISTINGS } from "@/lib/mock-data";
import { formatPrice } from "@/lib/utils";

export function VipEliteSection() {
  return (
    <section className="py-16 bg-gradient-to-b from-[#0F172A] to-[#111827] relative overflow-hidden">
      {/* Gold particles */}
      {Array.from({ length: 18 }).map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-1 h-1 bg-[#F59E0B] rounded-full"
          style={{ left: `${(i * 53) % 100}%`, top: `${(i * 37) % 100}%` }}
          animate={{ y: [-20, 20], opacity: [0.15, 0.55, 0.15], scale: [0.5, 1.4, 0.5] }}
          transition={{ duration: 3 + (i % 4), repeat: Infinity, delay: (i % 5) * 0.6 }}
        />
      ))}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex items-center justify-between mb-10">
          <div className="flex items-center gap-4">
            <div className="relative">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#F59E0B] to-[#D97706] flex items-center justify-center shadow-lg shadow-[#F59E0B]/30">
                <Crown className="w-7 h-7 text-white" />
              </div>
              <div className="absolute -top-1 -right-1 w-4 h-4 bg-[#22C55E] rounded-full border-2 border-[#0F172A] animate-pulse" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-2xl font-bold text-white">VIP ELITE</h2>
                <span className="px-2 py-0.5 bg-gradient-to-r from-[#F59E0B] to-[#D97706] text-white text-xs font-bold rounded-full">
                  PREMIUM
                </span>
              </div>
              <p className="text-white/50 text-sm mt-0.5">ელიტარული ქონება სრულყოფილი მდებარეობით</p>
            </div>
          </div>
          <a href="#" className="flex items-center gap-2 text-[#F59E0B] font-semibold hover:text-[#FBB033] transition-colors text-sm">
            ყველა ELITE
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {ELITE_LISTINGS.map((listing, i) => (
            <motion.div
              key={listing.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -4 }}
              className="group relative rounded-3xl overflow-hidden border border-[#F59E0B]/30 cursor-pointer bg-gradient-to-b from-white/5 to-white/[0.02] shadow-[0_0_40px_rgba(245,158,11,0.08)] hover:shadow-[0_0_60px_rgba(245,158,11,0.18)] hover:border-[#F59E0B]/60 transition-all duration-500"
            >
              <div className="relative h-72 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent z-10" />
                <Image
                  src={listing.image}
                  alt={listing.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover group-hover:scale-110 transition-transform duration-700"
                />

                <div className="absolute top-4 left-4 z-20 flex gap-2">
                  <div className="flex items-center gap-1.5 px-3 py-1.5 bg-gradient-to-r from-[#F59E0B] to-[#D97706] rounded-full shadow-lg">
                    <Crown className="w-3.5 h-3.5 text-white" />
                    <span className="text-white text-xs font-bold">VIP ELITE</span>
                  </div>
                  {listing.isNew && (
                    <div className="px-3 py-1.5 bg-[#22C55E] rounded-full">
                      <span className="text-white text-xs font-bold">ახალი</span>
                    </div>
                  )}
                </div>

                <button className="absolute top-4 right-4 z-20 w-9 h-9 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white/30 transition-colors">
                  <Heart className="w-4 h-4 text-white" />
                </button>

                <div className="absolute bottom-4 left-4 right-4 z-20 flex justify-between items-end">
                  <div>
                    <div className="text-3xl font-bold text-white">{formatPrice(listing.price, listing.currency)}</div>
                    {listing.pricePerSqm && (
                      <div className="text-[#F59E0B] text-sm font-medium">
                        {formatPrice(listing.pricePerSqm, listing.currency)}/მ²
                      </div>
                    )}
                  </div>
                  <div className="flex items-center gap-1 text-white/60 text-sm">
                    <Eye className="w-3.5 h-3.5" />
                    {listing.views}
                  </div>
                </div>
              </div>

              <div className="p-5">
                <h3 className="text-white font-semibold text-lg mb-1 group-hover:text-[#F59E0B] transition-colors line-clamp-1">
                  {listing.title}
                </h3>
                <p className="text-white/50 text-sm mb-4">{listing.district}, {listing.city}</p>

                <div className="flex items-center gap-4 text-white/60 text-sm mb-5">
                  <span className="flex items-center gap-1.5">
                    <Maximize2 className="w-3.5 h-3.5 text-white/30" />
                    {listing.area} მ²
                  </span>
                  <span className="flex items-center gap-1.5">
                    <BedDouble className="w-3.5 h-3.5 text-white/30" />
                    {listing.rooms} ოთახი
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Layers className="w-3.5 h-3.5 text-white/30" />
                    {listing.floor}/{listing.totalFloors}
                  </span>
                </div>

                <button className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-[#F59E0B] to-[#D97706] text-white font-bold py-3.5 rounded-2xl hover:shadow-lg hover:shadow-[#F59E0B]/30 active:scale-[0.98] transition-all">
                  <Phone className="w-4 h-4" />
                  დაგვიკავშირდით
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
