"use client";

import { Mail, Phone, MapPin } from "lucide-react";
import { FaFacebookF, FaInstagram, FaYoutube } from "react-icons/fa";

const navLinks = [
  { label: "Trang chủ", href: "#home" },
  { label: "Giới thiệu", href: "#about" },
  { label: "Điểm đến", href: "#destinations" },
  { label: "Ẩm thực", href: "#cuisine" },
  { label: "Thư viện", href: "#gallery" },
];

const socials = [
  { icon: FaFacebookF, href: "#", label: "Facebook" },
  { icon: FaInstagram, href: "#", label: "Instagram" },
  { icon: FaYoutube, href: "#", label: "Youtube" },
];

export default function Footer() {
  return (
    <footer className="bg-[#030712] pt-16 pb-8 px-5 sm:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          <div className="lg:col-span-1">
            <h3
              className="text-2xl font-bold mb-4"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              <span className="text-white">Đà</span>
              <span className="text-amber-400">Nẵng</span>
            </h3>
            <p className="text-white/40 text-sm leading-relaxed mb-5">
              Thành phố đáng sống bên dòng sông Hàn — nơi biển xanh gặp núi thẳm.
            </p>
            <div className="flex gap-2">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  className="w-9 h-9 rounded-lg bg-white/5 border border-white/[0.06] flex items-center justify-center text-white/50 hover:text-amber-400 hover:border-amber-400/30 transition-all"
                  aria-label={s.label}
                >
                  <s.icon size={14} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-white/70 uppercase tracking-wider mb-4">
              Điều hướng
            </h4>
            <ul className="space-y-2.5">
              {navLinks.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="text-white/40 hover:text-amber-400 transition-colors text-sm">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-white/70 uppercase tracking-wider mb-4">
              Liên hệ
            </h4>
            <ul className="space-y-3">
              <li className="flex items-center gap-3 text-white/40 text-sm">
                <MapPin size={14} className="text-amber-400 shrink-0" />
                Đà Nẵng, Việt Nam
              </li>
              <li className="flex items-center gap-3 text-white/40 text-sm">
                <Phone size={14} className="text-amber-400 shrink-0" />
                +84 236 3888 999
              </li>
              <li className="flex items-center gap-3 text-white/40 text-sm">
                <Mail size={14} className="text-amber-400 shrink-0" />
                hello@danang.travel
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-white/70 uppercase tracking-wider mb-4">
              Bản tin du lịch
            </h4>
            <p className="text-white/40 text-sm mb-4">
              Nhận gợi ý hành trình và ưu đãi mỗi tuần
            </p>
            <div className="flex gap-2">
              <input
                type="email"
                placeholder="Email của bạn"
                className="flex-1 min-w-0 px-4 py-2.5 rounded-lg bg-white/5 border border-white/[0.06] text-sm text-white placeholder:text-white/25 focus:outline-none focus:border-amber-400/40 transition-colors"
              />
              <button className="px-4 py-2.5 rounded-lg bg-amber-500 text-black text-sm font-semibold hover:bg-amber-400 transition-colors shrink-0">
                Gửi
              </button>
            </div>
          </div>
        </div>

        <div className="border-t border-white/5 pt-8 text-center">
          <p className="text-white/25 text-sm">
            © 2025 Discover Da Nang. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
