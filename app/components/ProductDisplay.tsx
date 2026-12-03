"use client";

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useState } from "react";
import Image from "next/image";
import { products, Product } from "../../data/product";

function formatRupiah(amount: number) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(amount);
}

function ProductCard({ product, index }: { product: Product; index: number }) {
  const [isHovered, setIsHovered] = useState(false);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [7.5, -7.5]), {
    stiffness: 300,
    damping: 30,
  });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-7.5, 7.5]), {
    stiffness: 300,
    damping: 30,
  });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseXPos = (e.clientX - rect.left - width / 2) / width;
    const mouseYPos = (e.clientY - rect.top - height / 2) / height;

    mouseX.set(mouseXPos);
    mouseY.set(mouseYPos);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 100 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.8,
        delay: index * 0.2,
        ease: "easeOut",
      }}
      viewport={{ once: true }}
      className="group cursor-pointer perspective-1000"
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
    >
      <motion.div
        style={{ rotateX, rotateY }}
        whileHover={{ z: 50 }}
        transition={{ duration: 0.1 }}
        className="relative bg-zinc-900 overflow-hidden transform-gpu"
      >
        <div className="relative aspect-[3/4] overflow-hidden">
          <motion.div
            animate={{
              scale: isHovered ? 1.1 : 1,
              opacity: isHovered ? 0 : 1,
            }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="absolute inset-0"
          >
            <Image
              src={product.image}
              alt={product.name}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
              className="object-cover"
            />
          </motion.div>

          <motion.div
            initial={{ scale: 1.2, opacity: 0 }}
            animate={{
              scale: isHovered ? 1.05 : 1.2,
              opacity: isHovered ? 1 : 0,
            }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="absolute inset-0"
          >
            <Image
              src={product.image}
              alt={`${product.name} lifestyle`}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
              className="object-cover"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: isHovered ? 0.3 : 0 }}
            transition={{ duration: 0.3 }}
            className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent"
          />

          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{
              opacity: isHovered ? 1 : 0,
              y: isHovered ? 0 : -20,
            }}
            transition={{ duration: 0.3, delay: 0.1 }}
            className="absolute top-4 left-4"
          >
            <div className="px-3 py-1 bg-white/10 backdrop-blur-md border border-white/20 text-white text-xs uppercase tracking-[0.2em] font-mono">
              TEE
            </div>
          </motion.div>

          <motion.button
            initial={{ opacity: 0, y: 20 }}
            animate={{
              opacity: isHovered ? 1 : 0,
              y: isHovered ? 0 : 20,
            }}
            transition={{ duration: 0.3, delay: 0.2 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="absolute bottom-4 right-4 px-4 py-2 bg-white text-black text-xs uppercase tracking-[0.2em] font-medium hover:bg-zinc-100 transition-colors"
          >
            ADD TO CART
          </motion.button>
        </div>

        <motion.div className="p-6 space-y-3">
          <motion.div
            animate={{ y: isHovered ? -5 : 0 }}
            transition={{ duration: 0.3 }}
          >
            <h3 className="text-white text-lg font-bold tracking-wide uppercase">
              {product.name}
            </h3>
            <motion.p
              initial={{ opacity: 0.7 }}
              animate={{ opacity: isHovered ? 1 : 0.7 }}
              transition={{ duration: 0.3 }}
              className="text-zinc-400 text-sm mt-1"
            >
              {product.description}
            </motion.p>
          </motion.div>

          <div className="flex justify-between items-center">
            <motion.span
              animate={{ scale: isHovered ? 1.05 : 1 }}
              transition={{ duration: 0.2 }}
              className="text-white text-xl font-bold"
            >
              {formatRupiah(product.price)}
            </motion.span>

            <motion.div
              initial={{ width: 0 }}
              animate={{ width: isHovered ? "24px" : "0px" }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              className="h-px bg-white origin-left"
            />
          </div>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}

export default function ProductDisplay() {
  return (
    <section className="py-24 px-8 lg:px-16 bg-black">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="max-w-6xl mx-auto mb-16"
      >
        <div className="flex justify-between items-end">
          <div>
            <h2 className="text-4xl md:text-6xl font-bold text-white uppercase tracking-tight">
              Featured
            </h2>
            <p className="text-zinc-400 mt-2 text-sm uppercase tracking-[0.2em] font-mono">
              Essential Collection
            </p>
          </div>

          <motion.button
            whileHover={{ x: 10 }}
            transition={{ duration: 0.2 }}
            className="text-white text-sm uppercase tracking-[0.2em] font-medium flex items-center space-x-2 group"
          >
            <span>View All</span>
            <motion.div
              animate={{ x: [0, 5, 0] }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="w-8 h-px bg-white"
            />
          </motion.button>
        </div>
      </motion.div>

      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((product, index) => (
            <ProductCard key={product.slug} product={product} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
