"use client";

import { motion } from "motion/react";
import Image from "next/image";
import { Building2, ArrowRight, MapPin } from "lucide-react";
import { NEW_PROJECTS } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

export function NewProjects() {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#2563EB] to-[#3B82F6] flex items-center justify-center shadow-lg shadow-[#2563EB]/25">
            <Building2 className="w-6 h-6 text-white" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-gray-900">ახალი პროექტები</h2>
            <p className="text-gray-500 text-sm">ახალაშენებული კომპლექსები</p>
          </div>
        </div>
        <a href="#" className="flex items-center gap-2 text-[#2563EB] font-semibold hover:text-[#1D4ED8] transition-colors text-sm">
          ყველას ნახვა
          <ArrowRight className="w-4 h-4" />
        </a>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {NEW_PROJECTS.map((project, i) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08, duration: 0.45 }}
            whileHover={{ y: -4 }}
            className="group relative rounded-2xl overflow-hidden cursor-pointer shadow-sm hover:shadow-xl transition-all duration-300"
          >
            <div className="relative h-64 overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent z-10" />
              <Image
                src={project.image}
                alt={project.name}
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover group-hover:scale-110 transition-transform duration-700"
              />

              <div
                className={cn(
                  "absolute top-4 left-4 z-20 px-3 py-1.5 rounded-lg text-xs font-bold text-white",
                  project.status === "მშენებარე" ? "bg-[#2563EB]" : "bg-[#16A34A]"
                )}
              >
                {project.status}
              </div>

              <div className="absolute bottom-0 left-0 right-0 z-20 p-5">
                <h3 className="text-white font-bold text-xl mb-1">{project.name}</h3>
                <p className="text-white/70 text-sm flex items-center gap-1.5 mb-3">
                  <MapPin className="w-3.5 h-3.5" />
                  {project.location}
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-[#22C55E] font-bold text-lg">{project.priceFrom}</span>
                  <span className="text-white/60 text-xs bg-white/10 backdrop-blur-sm px-2.5 py-1 rounded-lg">
                    {project.developer}
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
