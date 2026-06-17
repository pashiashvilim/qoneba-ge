import { Facebook, Instagram, Linkedin, Phone, Mail } from "lucide-react";

const COLUMNS = [
  {
    title: "ნავიგაცია",
    links: ["ყიდვა", "ქირაობა", "ახალი პროექტები", "სააგენტოები", "ფასები", "ბლოგი"],
  },
  {
    title: "კატეგორიები",
    links: ["ბინები იყიდება", "ბინები ქირავდება", "სახლები", "კომერციული", "მიწა", "დღიურად"],
  },
  {
    title: "დახმარება",
    links: ["როგორ დავამატო", "VIP პაკეტები", "წესები და პირობები", "კონფიდენციალურობა", "კონტაქტი"],
  },
];

export function Footer() {
  return (
    <footer className="bg-[#111827] text-white mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-1 mb-4">
              <span className="bg-gradient-to-r from-[#16A34A] to-[#22C55E] text-white font-bold text-lg px-3 py-1.5 rounded-xl">
                ქონება
              </span>
              <span className="font-bold text-lg">.ge</span>
            </div>
            <p className="text-white/50 text-sm leading-relaxed mb-4">
              საქართველოს თანამედროვე უძრავი ქონების პლატფორმა. იპოვე შენი ახალი
              სახლი სწრაფად და მარტივად.
            </p>
            <div className="flex gap-2">
              {[Facebook, Instagram, Linkedin].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#16A34A] transition-colors"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {COLUMNS.map((col) => (
            <div key={col.title}>
              <h4 className="font-semibold text-sm mb-4">{col.title}</h4>
              <ul className="space-y-2.5">
                {col.links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-white/50 text-sm hover:text-[#22C55E] transition-colors"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8 mt-10 border-t border-white/10">
          <div className="flex items-center gap-6 text-white/50 text-sm">
            <span className="flex items-center gap-2">
              <Phone className="w-4 h-4" /> 0 32 2 80 00 15
            </span>
            <span className="flex items-center gap-2">
              <Mail className="w-4 h-4" /> info@qoneba.ge
            </span>
          </div>
          <p className="text-white/40 text-xs">
            © 2026 ქონება.ge — ყველა უფლება დაცულია
          </p>
        </div>
      </div>
    </footer>
  );
}
