import Link from "next/link";
import { Building2, ShieldCheck, Zap, Heart } from "lucide-react";

const FEATURES = [
  { icon: Building2, text: "45,000+ გადამოწმებული განცხადება" },
  { icon: ShieldCheck, text: "სანდო სააგენტოები და დეველოპერები" },
  { icon: Zap, text: "სწრაფი ძიება AI ფილტრებით" },
  { icon: Heart, text: "შეინახე და მართე ფავორიტები" },
];

export default function AuthLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <div className="min-h-screen flex">
      {/* Brand panel */}
      <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#0F172A] via-[#111827] to-[#0F2417]" />
        <div className="absolute top-20 left-20 w-96 h-96 rounded-full bg-[#16A34A]/25 blur-3xl" />
        <div className="absolute bottom-20 right-10 w-80 h-80 rounded-full bg-[#2563EB]/20 blur-3xl" />
        <div
          className="absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />
        <div className="relative z-10 flex flex-col justify-between p-12 w-full">
          <Link href="/" className="flex items-center gap-1 w-max">
            <span className="bg-gradient-to-r from-[#16A34A] to-[#22C55E] text-white font-bold text-lg px-3 py-1.5 rounded-xl">
              ქონება
            </span>
            <span className="text-white font-bold text-lg">.ge</span>
          </Link>

          <div>
            <h2 className="text-4xl font-bold text-white leading-tight mb-4">
              იპოვე შენი
              <br />
              <span className="bg-gradient-to-r from-[#22C55E] to-[#16A34A] bg-clip-text text-transparent">
                ახალი სახლი
              </span>
            </h2>
            <p className="text-white/60 text-lg mb-10 max-w-md">
              შემოუერთდი საქართველოს #1 უძრავი ქონების პლატფორმას
            </p>
            <ul className="space-y-4">
              {FEATURES.map((f) => (
                <li key={f.text} className="flex items-center gap-3 text-white/80">
                  <div className="w-9 h-9 rounded-xl bg-white/10 flex items-center justify-center">
                    <f.icon className="w-4.5 h-4.5 text-[#22C55E]" />
                  </div>
                  {f.text}
                </li>
              ))}
            </ul>
          </div>

          <p className="text-white/40 text-sm">© 2026 ქონება.ge</p>
        </div>
      </div>

      {/* Form panel */}
      <div className="flex-1 flex items-center justify-center p-6 bg-[#F8FAFC]">
        <div className="w-full max-w-md">
          <Link href="/" className="lg:hidden flex items-center gap-1 w-max mb-8">
            <span className="bg-gradient-to-r from-[#16A34A] to-[#22C55E] text-white font-bold text-lg px-3 py-1.5 rounded-xl">
              ქონება
            </span>
            <span className="text-gray-900 font-bold text-lg">.ge</span>
          </Link>
          {children}
        </div>
      </div>
    </div>
  );
}
