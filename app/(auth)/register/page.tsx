"use client";

import { useState } from "react";
import Link from "next/link";
import { Mail, Lock, User, Phone, Loader2, ArrowRight, MailCheck } from "lucide-react";
import { AuthField } from "@/components/auth/AuthField";
import { SocialButtons } from "@/components/auth/SocialButtons";

export default function RegisterPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Demo: real flow → POST /auth/register → verification email sent
    setTimeout(() => {
      setLoading(false);
      setSent(true);
    }, 1200);
  };

  if (sent) {
    return (
      <div className="text-center">
        <div className="w-16 h-16 rounded-2xl bg-[#16A34A]/10 flex items-center justify-center mx-auto mb-5">
          <MailCheck className="w-8 h-8 text-[#16A34A]" />
        </div>
        <h1 className="text-2xl font-bold text-gray-900 mb-2">შეამოწმე ელ-ფოსტა</h1>
        <p className="text-gray-500 mb-6">
          ვერიფიკაციის ბმული გამოგზავნილია მისამართზე
          <br />
          <span className="font-semibold text-gray-800">{email || "your@email.com"}</span>
        </p>
        <p className="text-sm text-gray-400 mb-8">
          ანგარიში გააქტიურდება მხოლოდ ელ-ფოსტის დადასტურების შემდეგ. შეამოწმე
          spam საქაღალდეც.
        </p>
        <Link
          href="/login"
          className="inline-flex items-center gap-2 bg-gradient-to-r from-[#16A34A] to-[#22C55E] text-white font-bold py-3 px-6 rounded-xl hover:shadow-lg transition-all"
        >
          შესვლაზე გადასვლა
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    );
  }

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900 mb-1">რეგისტრაცია</h1>
      <p className="text-gray-500 mb-8">შექმენი ანგარიში წამებში</p>

      <SocialButtons />

      <div className="flex items-center gap-4 my-6">
        <div className="flex-1 h-px bg-gray-200" />
        <span className="text-xs text-gray-400">ან ელ-ფოსტით</span>
        <div className="flex-1 h-px bg-gray-200" />
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <AuthField icon={User} label="სახელი და გვარი" placeholder="გიორგი გელაშვილი" value={name} onChange={setName} />
        <AuthField icon={Mail} label="ელ-ფოსტა" type="email" placeholder="you@example.com" value={email} onChange={setEmail} />
        <AuthField icon={Phone} label="ტელეფონი" type="tel" placeholder="+995 5XX XX XX XX" value={phone} onChange={setPhone} />
        <AuthField icon={Lock} label="პაროლი" placeholder="მინ. 8 სიმბოლო" value={password} onChange={setPassword} isPassword />

        <label className="flex items-start gap-2 text-sm text-gray-600 cursor-pointer">
          <input type="checkbox" required className="w-4 h-4 mt-0.5 rounded border-gray-300 accent-[#16A34A]" />
          <span>
            ვეთანხმები{" "}
            <Link href="#" className="text-[#16A34A] hover:underline">წესებსა და პირობებს</Link>
          </span>
        </label>

        <button
          type="submit"
          disabled={loading}
          className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-[#16A34A] to-[#22C55E] text-white font-bold py-3.5 rounded-xl hover:shadow-lg hover:shadow-[#16A34A]/30 active:scale-[0.98] transition-all disabled:opacity-70"
        >
          {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : (<>რეგისტრაცია<ArrowRight className="w-4 h-4" /></>)}
        </button>
      </form>

      <p className="text-center text-sm text-gray-500 mt-8">
        უკვე გაქვს ანგარიში?{" "}
        <Link href="/login" className="font-semibold text-[#16A34A] hover:underline">
          შესვლა
        </Link>
      </p>
    </div>
  );
}
