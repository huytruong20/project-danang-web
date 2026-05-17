"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const destinations = [
  {
    name: "Cầu Rồng",
    desc: "Biểu tượng thành phố dài 666m, phun lửa và nước mỗi cuối tuần",
    image: "/images/caurong.jpg",
    tag: "Biểu tượng",
  },
  {
    name: "Bà Nà Hills",
    desc: "Cầu Vàng huyền thoại trên độ cao 1.487m giữa tầng mây",
    image: "/images/banahill2.jpg",
    tag: "Trên mây",
  },
  {
    name: "Biển Mỹ Khê",
    desc: "Top bãi biển đẹp nhất hành tinh theo Forbes, cát mịn sóng êm",
    image: "/images/mykhe.jpg",
    tag: "Biển",
  },
  {
    name: "Ngũ Hành Sơn",
    desc: "Năm ngọn núi thiêng với chùa cổ và hang động kỳ bí ngàn năm",
    image: "/images/nguhanhson.jpg",
    tag: "Tâm linh",
  },
  {
    name: "Bán đảo Sơn Trà",
    desc: "4.439 ha rừng nguyên sinh với đàn voọc chà vá chân nâu quý hiếm",
    image: "/images/sontra.jpg",
    tag: "Hoang dã",
  },
  {
    name: "Sun World",
    desc: "Vòng quay Sun Wheel cao 115m — lớn nhất Đông Nam Á",
    image: "/images/asiapark.jpg",
    tag: "Giải trí",
  },
];

export default function DestinationsSection() {
  return (
    <section id="destinations" className="py-24 sm:py-32 px-5 sm:px-8 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-[#050a14] via-[#080e1c] to-[#050a14]" />

      <div className="max-w-7xl mx-auto relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-14"
        >
          <div>
            <span className="text-amber-400 text-sm font-semibold tracking-[0.15em] uppercase">
              Điểm đến
            </span>
            <h2
              className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mt-3"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              Những nơi phải ghé thăm
            </h2>
          </div>
          <p className="text-white/40 max-w-md text-sm sm:text-base">
            6 trải nghiệm không thể bỏ lỡ khi đến với thành phố bên sông Hàn
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {destinations.map((dest, i) => (
            <motion.div
              key={dest.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="group relative rounded-2xl overflow-hidden cursor-pointer"
            >
              <div className="relative h-[320px] sm:h-[360px] overflow-hidden">
                <motion.div
                  className="absolute inset-0 bg-cover bg-center"
                  style={{ backgroundImage: `url('${dest.image}')` }}
                  whileHover={{ scale: 1.06 }}
                  transition={{ duration: 0.6 }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />

                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1.5 rounded-full bg-white/10 backdrop-blur-md text-white text-xs font-medium border border-white/10">
                    {dest.tag}
                  </span>
                </div>

                <div className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center border border-white/10 opacity-0 group-hover:opacity-100 transition-opacity">
                  <ArrowUpRight size={16} className="text-white" />
                </div>

                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <h3 className="text-xl sm:text-2xl font-bold text-white mb-2">
                    {dest.name}
                  </h3>
                  <p className="text-white/50 text-sm leading-relaxed">
                    {dest.desc}
                  </p>
                </div>
              </div>

              <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-amber-400 to-orange-400 scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
