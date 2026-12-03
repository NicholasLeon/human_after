"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import Hero from "./components/Hero";
import CategoryNavigation from "./components/CategoryNavigation";
import ProductDisplay from "./components/ProductDisplay";

export default function Home() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const backgroundY = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <div ref={containerRef} className="relative bg-black min-h-screen">
      <motion.div
        style={{ y: backgroundY }}
        className="absolute inset-0 bg-gradient-to-b from-neutral-900/20 via-transparent to-neutral-900/20 pointer-events-none"
      />

      <main className="relative z-10">
        <Hero />

        <motion.section
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1.2 }}
          viewport={{ once: true }}
          className="py-24 px-8 lg:px-16 bg-black"
        >
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            <motion.div
              initial={{ x: -100, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
              className="lg:col-span-7"
            >
              <h2 className="text-5xl md:text-7xl lg:text-8xl font-bold text-white leading-[0.9] tracking-tight">
                BUILT FOR
                <br />
                <span className="text-zinc-600">THE CITY</span>
              </h2>
            </motion.div>

            <motion.div
              initial={{ x: 100, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              viewport={{ once: true }}
              className="lg:col-span-5 space-y-6"
            >
              <p className="text-zinc-300 text-lg leading-relaxed">
                Technical garments designed for urban environments. Every piece
                engineered with purpose, built to withstand the demands of
                modern life.
              </p>
              <p className="text-zinc-500 text-sm uppercase tracking-[0.2em] font-mono">
                FUNCTIONAL MINIMALISM
              </p>
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: "100%" }}
                transition={{ duration: 1, delay: 0.6 }}
                viewport={{ once: true }}
                className="h-px bg-gradient-to-r from-white to-transparent"
              />
            </motion.div>
          </div>
        </motion.section>
        <CategoryNavigation />

        <motion.section className="py-24 px-8 lg:px-16 bg-zinc-950">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
              <motion.div
                initial={{ y: 100, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
                className="space-y-12"
              >
                <div>
                  <motion.div
                    initial={{ scale: 0.8, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    viewport={{ once: true }}
                    className="text-6xl font-bold text-white"
                  >
                    100%
                  </motion.div>
                  <p className="text-zinc-400 text-sm uppercase tracking-[0.2em] font-mono mt-2">
                    WATERPROOF
                  </p>
                </div>
                <div>
                  <motion.div
                    initial={{ scale: 0.8, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.6, delay: 0.4 }}
                    viewport={{ once: true }}
                    className="text-6xl font-bold text-white"
                  >
                    365
                  </motion.div>
                  <p className="text-zinc-400 text-sm uppercase tracking-[0.2em] font-mono mt-2">
                    DAYS TESTED
                  </p>
                </div>
              </motion.div>

              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                transition={{ duration: 1, delay: 0.3 }}
                viewport={{ once: true }}
                className="lg:col-span-2 aspect-[16/10] bg-zinc-800 flex items-center justify-center"
              >
                <div className="text-zinc-600 text-sm uppercase tracking-[0.2em] font-mono">
                  LIFESTYLE IMAGE
                </div>
              </motion.div>
            </div>
          </div>
        </motion.section>

        <ProductDisplay />

        <motion.section className="py-24 px-8 lg:px-16 bg-black border-t border-zinc-800">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <motion.div
                initial={{ x: -50, opacity: 0 }}
                whileInView={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
              >
                <h3 className="text-4xl md:text-6xl font-bold text-white uppercase tracking-tight">
                  Stay Updated
                </h3>
                <p className="text-zinc-400 mt-4 max-w-md">
                  Get notified about new drops, technical updates, and exclusive
                  access to limited releases.
                </p>
              </motion.div>

              <motion.div
                initial={{ x: 50, opacity: 0 }}
                whileInView={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                viewport={{ once: true }}
                className="space-y-4"
              >
                <div className="flex">
                  <input
                    type="email"
                    placeholder="Enter your email"
                    className="flex-1 px-4 py-3 bg-zinc-900 border border-zinc-700 text-white placeholder-zinc-500 focus:outline-none focus:border-white transition-colors"
                  />
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="px-6 py-3 bg-white text-black text-sm uppercase tracking-[0.2em] font-medium hover:bg-zinc-100 transition-colors"
                  >
                    Subscribe
                  </motion.button>
                </div>
                <p className="text-zinc-500 text-xs">
                  By subscribing you agree to our privacy policy.
                </p>
              </motion.div>
            </div>
          </div>
        </motion.section>
      </main>
    </div>
  );
}
