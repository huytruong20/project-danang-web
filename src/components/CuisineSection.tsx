"use client";

import { motion } from "framer-motion";

const dishes = [
  {
    name: "Mì Quảng",
    desc: "Sợi mì dẹt vàng ươm tẩm nghệ, chan nước dùng tôm cua đậm vị",
    image: "https://images.unsplash.com/photo-1582878826629-29b7ad1cdc43?q=80&w=600&auto=format",
    price: "35.000đ",
  },
  {
    name: "Hải sản tươi sống",
    desc: "Tôm hùm, cua, ghẹ — vớt lên bàn trong 30 phút ngay bờ biển",
    image: "https://images.unsplash.com/photo-1615141982883-c7ad0e69fd62?q=80&w=600&auto=format",
    price: "200.000đ",
  },
  {
    name: "Bún chả cá",
    desc: "Nước dùng trong từ xương cá, chả cá chiên vàng thơm phức",
    image: "https://images.unsplash.com/photo-1569058242253-92a9c755a0ec?q=80&w=600&auto=format",
    price: "30.000đ",
  },
  {
    name: "Bánh tráng cuốn thịt heo",
    desc: "Thịt ba chỉ cuốn rau thơm mười loại, chấm mắm nêm chuẩn vị",
    image: "https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=600&auto=format",
    price: "45.000đ",
  },
  {
    name: "Bánh xèo giòn",
    desc: "Vỏ bột gạo giòn tan, nhân tôm đất giá đỗ, cuốn rau rừng",
    image: "/images/banhxeo.jpg",
    price: "5.000đ",
  },
  {
    name: "Bánh mì lò than",
    desc: "Nướng lò than giòn rụm, nhồi patê gan và nước sốt bí truyền",
    image: "/images/banhmi.jpg",
    price: "15.000đ",
  },
];

export default function CuisineSection() {
  return (
    <section id="cuisine" className="py-24 sm:py-32 px-5 sm:px-8 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-[#050a14] via-[#0c1020] to-[#050a14]" />
      <div className="absolute top-1/3 right-0 w-[500px] h-[500px] bg-orange-500/5 rounded-full blur-[200px]" />

      <div className="max-w-6xl mx-auto relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <span className="text-amber-400 text-sm font-semibold tracking-[0.15em] uppercase">
            Ẩm thực
          </span>
          <h2
            className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mt-3 mb-5"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            Nếm trọn vị miền Trung
          </h2>
          <p className="text-white/40 max-w-xl mx-auto">
            Hương vị đặc trưng chỉ có ở Đà Nẵng — từ bún chả cá sáng sớm
            đến hải sản nướng bên bờ biển đêm
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {dishes.map((dish, i) => (
            <motion.div
              key={dish.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="group rounded-2xl overflow-hidden bg-white/[0.03] border border-white/[0.06] hover:border-white/10 transition-all duration-300"
            >
              <div className="relative h-48 overflow-hidden">
                <motion.div
                  className="absolute inset-0 bg-cover bg-center"
                  style={{ backgroundImage: `url('${dish.image}')` }}
                  whileHover={{ scale: 1.08 }}
                  transition={{ duration: 0.5 }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#050a14] to-transparent opacity-60" />
                <span className="absolute bottom-3 left-3 px-3 py-1 rounded-full bg-amber-500/90 text-black text-xs font-bold">
                  {dish.price}
                </span>
              </div>

              <div className="p-5">
                <h3 className="text-lg font-bold text-white group-hover:text-amber-400 transition-colors mb-2">
                  {dish.name}
                </h3>
                <p className="text-white/40 text-sm leading-relaxed">
                  {dish.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
