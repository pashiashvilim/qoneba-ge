"use client";

import { useState, useEffect } from "react";
import { Heart, Search, User, Plus, Globe, Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";

const NAV = [
  "ყიდვა",
  "ქირაობა",
  "ახალი პროექტები",
  "სააგენტოები",
  "ფასები",
  "ბლოგი",
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 transition-all duration-300",
        scrolled
          ? "bg-white/80 backdrop-blur-xl border-b border-gray-100 shadow-sm"
          : "bg-white border-b border-gray-100"
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <a href="/" className="flex items-center gap-2">
            <div className="flex items-center gap-0">
              <span className="bg-gradient-to-r from-[#16A34A] to-[#22C55E] text-white font-bold text-lg px-3 py-1.5 rounded-xl">
                ქონება
              </span>
              <span className="text-gray-900 font-bold text-lg ml-1">.ge</span>
            </div>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-7">
            {NAV.map((item) => (
              <a
                key={item}
                href="#"
                className="text-sm font-medium text-gray-600 hover:text-[#16A34A] transition-colors relative group"
              >
                {item}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#16A34A] group-hover:w-full transition-all duration-300" />
              </a>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-2">
            <button className="hidden sm:flex items-center gap-1.5 text-sm font-medium text-gray-600 hover:text-gray-900 px-3 py-2 rounded-xl hover:bg-gray-50 transition-colors">
              <Globe className="w-4 h-4" />
              ქარ
            </button>
            <button className="hidden sm:flex w-10 h-10 items-center justify-center text-gray-600 hover:text-[#16A34A] hover:bg-gray-50 rounded-xl transition-colors">
              <Heart className="w-5 h-5" />
            </button>
            <button className="hidden sm:flex w-10 h-10 items-center justify-center text-gray-600 hover:text-[#16A34A] hover:bg-gray-50 rounded-xl transition-colors">
              <Search className="w-5 h-5" />
            </button>
            <button className="hidden md:flex items-center gap-1.5 text-sm font-medium text-gray-700 px-3 py-2 rounded-xl border border-gray-200 hover:border-gray-300 transition-colors">
              <User className="w-4 h-4" />
              შესვლა
            </button>
            <button className="flex items-center gap-1.5 text-sm font-bold text-white bg-gradient-to-r from-[#16A34A] to-[#22C55E] px-4 py-2.5 rounded-xl hover:shadow-lg hover:shadow-[#16A34A]/30 active:scale-95 transition-all">
              <Plus className="w-4 h-4" />
              <span className="hidden sm:inline">დამატება</span>
            </button>
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden w-10 h-10 flex items-center justify-center text-gray-700"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <nav className="lg:hidden border-t border-gray-100 bg-white px-4 py-3 space-y-1">
          {NAV.map((item) => (
            <a
              key={item}
              href="#"
              className="block px-3 py-2.5 text-sm font-medium text-gray-700 rounded-xl hover:bg-gray-50"
            >
              {item}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
