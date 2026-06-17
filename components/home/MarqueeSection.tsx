"use client";

import { motion } from "motion/react";
import { MARQUEE_TRACKS, type MarqueeTrack } from "@/lib/mock-data";

function Track({ track, direction }: { track: MarqueeTrack; direction: 1 | -1 }) {
  const items = [...track.items, ...track.items, ...track.items];

  return (
    <div className={`py-3 bg-gradient-to-r ${track.bg} border-y border-gray-100/60`}>
      <div className="flex items-center gap-2 mb-1.5 px-4 sm:px-8 max-w-7xl mx-auto">
        <span className="text-base">{track.icon}</span>
        <span className="text-[11px] font-semibold text-gray-500 uppercase tracking-wider">
          {track.label}
        </span>
      </div>
      <div className="flex overflow-hidden">
        <motion.div
          className="flex gap-3 whitespace-nowrap pl-3"
          animate={{ x: direction === 1 ? ["0%", "-33.33%"] : ["-33.33%", "0%"] }}
          transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
        >
          {items.map((item, i) => (
            <span
              key={i}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border shadow-sm text-sm font-medium text-gray-700 cursor-pointer hover:text-[#16A34A] transition-colors"
              style={{ borderColor: `${track.color}25` }}
            >
              <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: track.color }} />
              {item}
            </span>
          ))}
        </motion.div>
      </div>
    </div>
  );
}

export function MarqueeSection() {
  return (
    <section className="bg-white overflow-hidden border-b border-gray-100">
      {MARQUEE_TRACKS.map((track, i) => (
        <Track key={track.label} track={track} direction={i % 2 === 0 ? 1 : -1} />
      ))}
    </section>
  );
}
