"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useState, useRef } from "react";
import Image from "next/image";
import { products } from "../../data/product";

export default function CategoryNavigation() {
  const [hoveredSlug, setHoveredSlug] = useState<string | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const x = useTransform(scrollYProgress, [0, 1], [-50, 50]);

  return (
    <motion.section
      ref={containerRef}
      className="relative py-24 bg-black overflow-hidden"
    >
      <div className="absolute inset-0">
        {products.map((product) => (
          <motion.div
            key={product.slug}
            initial={{ opacity: 0 }}
            animate={{
              opacity: hoveredSlug === product.slug ? 0.15 : 0,
            }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="absolute inset-0"
          >
            <div className="w-full relative h-full bg-linear-to-r from-black via-transparent to-black">
              <Image
                src={product.image}
                alt={product.name}
                fill
                className="object-cover"
              />
            </div>
          </motion.div>
        ))}
      </div>

      <div className="relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="px-8 lg:px-16 mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white uppercase tracking-wide">
            Collections
          </h2>
          <p className="text-zinc-400 mt-2 text-sm uppercase tracking-[0.2em] font-mono">
            Heavyweight Series
          </p>
        </motion.div>

        <motion.div style={{ x }} className="flex space-x-8 px-8 lg:px-16">
          {products.map((product, index) => (
            <motion.div
              key={product.slug}
              initial={{ opacity: 0, y: 100 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.8,
                delay: index * 0.1,
                ease: "easeOut",
              }}
              viewport={{ once: true }}
              onMouseEnter={() => setHoveredSlug(product.slug)}
              onMouseLeave={() => setHoveredSlug(null)}
              className="group flex-shrink-0 cursor-pointer"
            >
              <div className="relative">
                <motion.div
                  whileHover={{ y: -10 }}
                  transition={{ duration: 0.3, ease: "easeOut" }}
                  className="space-y-2"
                >
                  <motion.h3
                    className="text-4xl md:text-6xl lg:text-7xl font-bold text-white group-hover:text-zinc-300 transition-colors duration-300 tracking-tight"
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 0.2 }}
                  >
                    {product.name}
                  </motion.h3>

                  <motion.p
                    initial={{ opacity: 0, y: 10 }}
                    animate={{
                      opacity: hoveredSlug === product.slug ? 1 : 0,
                      y: hoveredSlug === product.slug ? 0 : 10,
                    }}
                    transition={{ duration: 0.3 }}
                    className="text-zinc-400 text-sm uppercase tracking-[0.2em] font-mono"
                  >
                    {product.description}
                  </motion.p>
                </motion.div>

                <motion.div
                  initial={{ width: 0 }}
                  animate={{
                    width: hoveredSlug === product.slug ? "100%" : "0%",
                  }}
                  transition={{ duration: 0.3, ease: "easeOut" }}
                  className="h-px bg-white mt-4 origin-left"
                />
              </div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          viewport={{ once: true }}
          className="flex justify-center space-x-2 mt-16"
        >
          {products.map((product) => (
            <motion.div
              key={product.slug}
              whileHover={{ scale: 1.2 }}
              className={`w-1 h-1 rounded-full cursor-pointer transition-colors duration-300 ${
                hoveredSlug === product.slug ? "bg-white" : "bg-zinc-600"
              }`}
            />
          ))}
        </motion.div>
      </div>
    </motion.section>
  );
}
