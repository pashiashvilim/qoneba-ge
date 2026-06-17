"use client";

import { useState } from "react";
import { motion } from "motion/react";
import Image from "next/image";
import { Heart, MapPin, Maximize2, BedDouble, Layers, Clock, Crown, Star } from "lucide-react";
import { cn, formatPrice } from "@/lib/utils";
import type { Listing } from "@/lib/mock-data";

const VIP_STYLES = {
  FREE: null,
  VIP: { border: "border-[#22C55E]/40", badge: "bg-[#16A34A] text-white", label: "VIP", icon: null },
  VIP_PLUS: { border: "border-[#3B82F6]/40", badge: "bg-[#2563EB] text-white", label: "VIP+", icon: Star },
  VIP_ELITE: {
    border: "border-[#F59E0B]/50",
    badge: "bg-gradient-to-r from-[#F59E0B] to-[#D97706] text-white",
    label: "ELITE",
    icon: Crown,
  },
} as const;

const MONTHS = ["იან", "თებ", "მარ", "აპრ", "მაი", "ივნ", "ივლ", "აგვ", "სექ", "ოქტ", "ნოე", "დეკ"];

function formatDate(date: string) {
  const d = new Date(date);
  return `${d.getDate()} ${MONTHS[d.getMonth()]}`;
}

export function ListingCard({ listing }: { listing: Listing }) {
  const [isFav, setIsFav] = useState(false);
  const vip = VIP_STYLES[listing.vipTier];
  const VipIcon = vip?.icon;

  return (
    <motion.article
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2 }}
      className={cn(
        "group relative bg-white rounded-2xl overflow-hidden border transition-all duration-300 hover:shadow-xl",
        vip ? vip.border : "border-gray-100 hover:border-gray-200"
      )}
    >
      <div className="relative h-52 overflow-hidden bg-gray-100">
        <Image
          src={listing.image}
          alt={listing.title}
          fill
          sizes="(max-width: 768px) 100vw, 25vw"
          className="object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />

        {vip && (
          <div className={cn("absolute top-3 left-3 flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-bold", vip.badge)}>
            {VipIcon && <VipIcon className="w-3 h-3" />}
            {vip.label}
          </div>
        )}

        {listing.isNew && (
          <div className="absolute top-3 left-3 mt-8 px-2 py-0.5 bg-white/90 text-[#16A34A] text-[10px] font-bold rounded">
            ახალი
          </div>
        )}

        <button
          onClick={() => setIsFav(!isFav)}
          className="absolute top-3 right-3 w-8 h-8 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-md hover:scale-110 active:scale-90 transition-transform"
        >
          <Heart className={cn("w-4 h-4 transition-colors", isFav ? "fill-red-500 text-red-500" : "text-gray-400")} />
        </button>

        <div className="absolute bottom-3 right-3 flex items-center gap-1 px-2 py-0.5 bg-black/50 backdrop-blur-sm rounded-md text-white text-[11px] font-medium">
          <span>{listing.imageCount}</span> 📷
        </div>
      </div>

      <div className="p-4">
        <div className="flex items-start justify-between mb-2">
          <div>
            <div className="text-xl font-bold text-gray-900">{formatPrice(listing.price, listing.currency)}</div>
            {listing.pricePerSqm && (
              <div className="text-xs text-gray-400 mt-0.5">{formatPrice(listing.pricePerSqm, listing.currency)}/მ²</div>
            )}
          </div>
          {listing.listingType === "RENT" && (
            <span className="text-[11px] font-medium text-[#2563EB] bg-[#2563EB]/10 px-2 py-1 rounded-lg">/თვე</span>
          )}
          {listing.listingType === "DAILY" && (
            <span className="text-[11px] font-medium text-[#7C3AED] bg-[#7C3AED]/10 px-2 py-1 rounded-lg">/დღე</span>
          )}
        </div>

        <h3 className="text-sm font-medium text-gray-700 mb-3 line-clamp-2 group-hover:text-[#16A34A] transition-colors min-h-[2.5rem]">
          {listing.title}
        </h3>

        <div className="flex items-center gap-3 text-gray-500 text-xs mb-3 flex-wrap">
          {listing.area && (
            <span className="flex items-center gap-1">
              <Maximize2 className="w-3 h-3" />
              {listing.area} მ²
            </span>
          )}
          {listing.rooms && (
            <span className="flex items-center gap-1">
              <BedDouble className="w-3 h-3" />
              {listing.rooms}
            </span>
          )}
          {listing.floor && (
            <span className="flex items-center gap-1">
              <Layers className="w-3 h-3" />
              {listing.floor}/{listing.totalFloors}
            </span>
          )}
        </div>

        <div className="flex items-center justify-between text-xs text-gray-400 pt-3 border-t border-gray-50">
          <span className="flex items-center gap-1">
            <MapPin className="w-3 h-3" />
            {listing.district}, {listing.city}
          </span>
          <span className="flex items-center gap-1">
            <Clock className="w-3 h-3" />
            {formatDate(listing.publishedAt)}
          </span>
        </div>
      </div>
    </motion.article>
  );
}
