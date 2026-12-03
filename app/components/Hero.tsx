"use client";

import { motion } from "framer-motion";

export default function Hero() {
  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1.2, ease: "easeOut" }}
      className="relative min-h-screen flex flex-col justify-between px-6 sm:px-12 lg:px-20 bg-black overflow-hidden pt-32 pb-12"
    >
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-zinc-800/20 rounded-full blur-[140px]" />
        <div
          className="absolute inset-0 opacity-[0.05]"
          style={{
            backgroundImage: `linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)`,
            backgroundSize: "4rem 4rem",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black" />
      </div>

      <div className="relative z-10 max-w-7xl w-full my-auto py-12">
        <div className="space-y-8">
          <div className="overflow-hidden">
            <motion.h1
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              transition={{ duration: 1, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="text-7xl sm:text-9xl md:text-[11rem] lg:text-[13rem] font-extrabold leading-[0.8] tracking-tighter text-white uppercase select-none"
            >
              HUMAN
            </motion.h1>
          </div>

          <div className="overflow-hidden flex flex-col md:flex-row md:items-end justify-between gap-6">
            <motion.h1
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              transition={{ duration: 1, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="text-7xl sm:text-9xl md:text-[11rem] lg:text-[13rem] font-extrabold leading-[0.8] tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-zinc-200 via-zinc-500 to-zinc-800 uppercase select-none"
            >
              AFTER
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.7 }}
              className="text-zinc-400 text-sm md:text-base font-light max-w-sm leading-relaxed mb-2"
            >
              Matte hardware, built to be lived in. Technical heavy cotton
              garments designed for the modern nomad.
            </motion.p>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.9 }}
          className="mt-12 flex items-center space-x-6"
        >
          <motion.a
            href="#products"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="group relative px-9 py-4 bg-white text-black text-xs uppercase tracking-[0.25em] font-semibold overflow-hidden transition-all duration-300"
          >
            <motion.div
              className="absolute inset-0 bg-zinc-800"
              initial={{ x: "-100%" }}
              whileHover={{ x: 0 }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
            />
            <span className="relative z-10 group-hover:text-white transition-colors duration-300">
              DISCOVER CATALOG
            </span>
          </motion.a>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 1 }}
        className="relative z-10 w-full flex justify-between items-end border-t border-zinc-900 pt-6"
      >
        <div className="text-[10px] font-mono text-zinc-600 tracking-widest uppercase">
          [ 07.13.94 — EDITION_01 ]
        </div>

        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="flex items-center space-x-3 text-[10px] font-mono text-zinc-500 uppercase tracking-widest cursor-pointer"
        >
          <span>SCROLL DOWN</span>
          <div className="w-4 h-px bg-zinc-500" />
        </motion.div>
      </motion.div>
    </motion.section>
  );
}
