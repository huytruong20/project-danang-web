"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { ArrowDown } from "lucide-react";

export default function HeroSection() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "40%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <section id="home" ref={ref} className="relative h-screen overflow-hidden">
      <motion.div style={{ y }} className="absolute inset-0">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1559592413-7cec4d0cae2b?q=80&w=2000&auto=format')",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#050a14]/60 via-[#050a14]/30 to-[#050a14]" />
      </motion.div>

      <motion.div
        style={{ opacity }}
        className="relative h-full flex flex-col items-center justify-center text-center px-5"
      >
        <motion.span
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="inline-block px-5 py-2 mb-6 rounded-full border border-amber-400/30 text-amber-400 text-xs sm:text-sm tracking-[0.2em] uppercase"
        >
          Miền Trung Việt Nam
        </motion.span>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.7 }}
          className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold text-white mb-6 leading-[1.1]"
          style={{ fontFamily: "var(--font-heading)" }}
        >
          Khám phá
          <br />
          <span className="bg-gradient-to-r from-amber-300 via-orange-300 to-rose-300 bg-clip-text text-transparent">
            Đà Nẵng
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.7 }}
          className="text-base sm:text-lg text-white/60 mb-10 max-w-lg"
        >
          Nơi núi rừng chạm biển xanh, nơi mỗi khoảnh khắc là một kỷ niệm đẹp
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 0.7 }}
          className="flex gap-4"
        >
          <a
            href="#destinations"
            className="px-7 py-3.5 bg-amber-500 hover:bg-amber-400 text-black font-semibold rounded-full transition-colors text-sm"
          >
            Bắt đầu khám phá
          </a>
          <a
            href="#video"
            className="px-7 py-3.5 border border-white/20 hover:border-white/40 text-white rounded-full transition-colors text-sm hover:bg-white/5"
          >
            Xem video
          </a>
        </motion.div>
      </motion.div>

      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2.5, repeat: Infinity }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/30"
      >
        <ArrowDown size={24} />
      </motion.div>
    </section>
  );
}
