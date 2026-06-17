"use client";

import { useState } from "react";
import Link from "next/link";
import { Mail, Loader2, ArrowRight, ArrowLeft, MailCheck } from "lucide-react";
import { AuthField } from "@/components/auth/AuthField";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Demo: real flow → POST /auth/forgot-password → secure token emailed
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
        <h1 className="text-2xl font-bold text-gray-900 mb-2">ბმული გაიგზავნა</h1>
        <p className="text-gray-500 mb-8">
          პაროლის აღდგენის ბმული გამოგზავნილია
          <br />
          <span className="font-semibold text-gray-800">{email || "your@email.com"}</span>-ზე.
          ბმული აქტიურია 30 წუთის განმავლობაში.
        </p>
        <Link href="/login" className="inline-flex items-center gap-2 text-[#16A34A] font-semibold hover:underline">
          <ArrowLeft className="w-4 h-4" />
          შესვლაზე დაბრუნება
        </Link>
      </div>
    );
  }

  return (
    <div>
      <Link href="/login" className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-gray-800 mb-6 transition-colors">
        <ArrowLeft className="w-4 h-4" />
        შესვლა
      </Link>
      <h1 className="text-2xl font-bold text-gray-900 mb-1">პაროლის აღდგენა</h1>
      <p className="text-gray-500 mb-8">
        შეიყვანე ელ-ფოსტა და გამოგიგზავნით აღდგენის ბმულს
      </p>

      <form onSubmit={handleSubmit} className="space-y-4">
        <AuthField icon={Mail} label="ელ-ფოსტა" type="email" placeholder="you@example.com" value={email} onChange={setEmail} />
        <button
          type="submit"
          disabled={loading}
          className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-[#16A34A] to-[#22C55E] text-white font-bold py-3.5 rounded-xl hover:shadow-lg hover:shadow-[#16A34A]/30 active:scale-[0.98] transition-all disabled:opacity-70"
        >
          {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : (<>ბმულის გაგზავნა<ArrowRight className="w-4 h-4" /></>)}
        </button>
      </form>
    </div>
  );
}
