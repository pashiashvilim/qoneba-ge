"use client";

import { useState } from "react";
import Link from "next/link";
import { Mail, Lock, Loader2, ArrowRight } from "lucide-react";
import { AuthField } from "@/components/auth/AuthField";
import { SocialButtons } from "@/components/auth/SocialButtons";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Demo: simulate request (real auth wires to NestJS /auth/login)
    setTimeout(() => setLoading(false), 1200);
  };

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900 mb-1">შესვლა</h1>
      <p className="text-gray-500 mb-8">კეთილი იყოს შენი დაბრუნება 👋</p>

      <SocialButtons />

      <div className="flex items-center gap-4 my-6">
        <div className="flex-1 h-px bg-gray-200" />
        <span className="text-xs text-gray-400">ან ელ-ფოსტით</span>
        <div className="flex-1 h-px bg-gray-200" />
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <AuthField
          icon={Mail}
          label="ელ-ფოსტა"
          type="email"
          placeholder="you@example.com"
          value={email}
          onChange={setEmail}
        />
        <AuthField
          icon={Lock}
          label="პაროლი"
          placeholder="••••••••"
          value={password}
          onChange={setPassword}
          isPassword
        />

        <div className="flex items-center justify-between">
          <label className="flex items-center gap-2 text-sm text-gray-600 cursor-pointer">
            <input type="checkbox" className="w-4 h-4 rounded border-gray-300 accent-[#16A34A]" />
            დამიმახსოვრე
          </label>
          <Link href="/forgot-password" className="text-sm font-medium text-[#16A34A] hover:underline">
            დაგავიწყდა პაროლი?
          </Link>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-[#16A34A] to-[#22C55E] text-white font-bold py-3.5 rounded-xl hover:shadow-lg hover:shadow-[#16A34A]/30 active:scale-[0.98] transition-all disabled:opacity-70"
        >
          {loading ? (
            <Loader2 className="w-5 h-5 animate-spin" />
          ) : (
            <>
              შესვლა
              <ArrowRight className="w-4 h-4" />
            </>
          )}
        </button>
      </form>

      <p className="text-center text-sm text-gray-500 mt-8">
        არ გაქვს ანგარიში?{" "}
        <Link href="/register" className="font-semibold text-[#16A34A] hover:underline">
          დარეგისტრირდი
        </Link>
      </p>
    </div>
  );
}
