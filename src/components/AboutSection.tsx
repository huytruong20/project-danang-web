"use client";

import { motion } from "framer-motion";
import { MapPin, Thermometer, Users, Waves } from "lucide-react";

const stats = [
  { icon: Waves, value: "90 km", label: "Bờ biển", color: "text-cyan-400" },
  { icon: Thermometer, value: "25°C", label: "Quanh năm", color: "text-amber-400" },
  { icon: Users, value: "10M+", label: "Du khách/năm", color: "text-rose-400" },
  { icon: MapPin, value: "1.285 km²", label: "Diện tích", color: "text-emerald-400" },
];

export default function AboutSection() {
  return (
    <section id="about" className="py-24 sm:py-32 px-5 sm:px-8 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-[#050a14] via-[#0a1628] to-[#050a14]" />
      <div className="absolute top-0 left-1/3 w-[600px] h-[600px] bg-cyan-500/5 rounded-full blur-[200px]" />

      <div className="max-w-6xl mx-auto relative">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <span className="text-amber-400 text-sm font-semibold tracking-[0.15em] uppercase">
              Về Đà Nẵng
            </span>
            <h2
              className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mt-4 mb-6 leading-tight"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              Thành phố đáng sống
              <br />
              <span className="text-white/40">nhất Việt Nam</span>
            </h2>
            <p className="text-white/50 leading-relaxed mb-6">
              Đà Nẵng nằm giữa ba di sản thế giới UNESCO — Cố đô Huế, Phố cổ Hội An
              và Thánh địa Mỹ Sơn. Với bãi biển Mỹ Khê từng được Forbes bình chọn là
              một trong những bãi biển quyến rũ nhất hành tinh, cùng Bà Nà Hills trên
              đỉnh mây, thành phố là điểm đến mơ ước của hàng triệu du khách.
            </p>
            <p className="text-white/50 leading-relaxed">
              Từ bán đảo Sơn Trà hoang sơ với đàn voọc quý hiếm đến cầu Rồng phun lửa
              giữa lòng thành phố — Đà Nẵng mang đến sự pha trộn hoàn hảo giữa thiên
              nhiên kỳ vĩ và cuộc sống đô thị hiện đại.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="grid grid-cols-2 gap-4"
          >
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 + i * 0.1 }}
                className="p-6 rounded-2xl bg-white/[0.03] border border-white/[0.06] hover:border-white/10 transition-colors"
              >
                <stat.icon size={24} className={`${stat.color} mb-4`} />
                <div className="text-2xl sm:text-3xl font-bold text-white mb-1">
                  {stat.value}
                </div>
                <div className="text-white/40 text-sm">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
