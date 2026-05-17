"use client";

import { motion } from "framer-motion";
import { Play } from "lucide-react";
import { useState } from "react";

export default function VideoSection() {
  const [playing, setPlaying] = useState(false);

  return (
    <section id="video" className="py-24 sm:py-32 px-5 sm:px-8 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-[#050a14] via-[#0a1020] to-[#050a14]" />

      <div className="max-w-5xl mx-auto relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="text-amber-400 text-sm font-semibold tracking-[0.15em] uppercase">
            Video
          </span>
          <h2
            className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mt-3 mb-5"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            Đà Nẵng từ trên cao
          </h2>
          <p className="text-white/40 max-w-lg mx-auto">
            Bay trên bầu trời thành phố — từ đỉnh Sơn Trà đến bãi biển Mỹ Khê
            lúc hoàng hôn
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative rounded-2xl overflow-hidden aspect-video border border-white/[0.06] shadow-2xl shadow-black/30"
        >
          {!playing ? (
            <>
              <div
                className="absolute inset-0 bg-cover bg-center"
                style={{
                  backgroundImage:
                    "url('https://images.unsplash.com/photo-1559592413-7cec4d0cae2b?q=80&w=1600&auto=format')",
                }}
              />
              <div className="absolute inset-0 bg-black/40" />

              <div className="absolute inset-0 flex items-center justify-center">
                <motion.button
                  onClick={() => setPlaying(true)}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  className="relative"
                  aria-label="Phát video"
                >
                  <motion.div
                    className="absolute inset-0 rounded-full bg-amber-400/30"
                    animate={{ scale: [1, 1.6, 1], opacity: [0.4, 0, 0.4] }}
                    transition={{ duration: 2.5, repeat: Infinity }}
                  />
                  <div className="relative w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-amber-500 flex items-center justify-center shadow-xl shadow-amber-500/30">
                    <Play size={24} className="text-black fill-black ml-1" />
                  </div>
                </motion.button>
              </div>
            </>
          ) : (
            <iframe
              src="https://www.youtube.com/embed/PzC4_zNcSSM?autoplay=1&rel=0&modestbranding=1"
              title="Đà Nẵng từ trên cao"
              className="absolute inset-0 w-full h-full"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              loading="lazy"
            />
          )}
        </motion.div>
      </div>
    </section>
  );
}
