"use client";

import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

export default function Navbar() {
  const { scrollY } = useScroll();
  const [isScrolled, setIsScrolled] = useState(false);

  useMotionValueEvent(scrollY, "change", (latest) => {
    if (latest > 50) {
      setIsScrolled(true);
    } else {
      setIsScrolled(false);
    }
  });

  const navLinks = [
    { name: "CATALOG", href: "#products" },
    { name: "COLLECTIONS", href: "#collections" },
    { name: "ABOUT", href: "#about" },
  ];

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="fixed top-0 left-0 right-0 z-50 flex justify-center px-4 sm:px-8 py-4 pointer-events-none"
    >
      <div
        className={`w-full max-w-7xl flex items-center justify-between px-6 py-3 rounded-none sm:rounded-full transition-all duration-300 pointer-events-auto ${
          isScrolled
            ? "bg-black/80 backdrop-blur-md border border-white/10 shadow-lg shadow-black/50"
            : "bg-transparent border border-transparent"
        }`}
      >
        <Link href="/" className="flex items-center space-x-3 group">
          <div className="relative w-8 h-8 flex items-center justify-center">
            <Image
              src="/logo.svg"
              alt="Human After Logo"
              width={32}
              height={32}
              loading="eager"
              className="object-contain invert group-hover:scale-105 transition-transform duration-300"
            />
          </div>
        </Link>

        <nav className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="text-xs font-mono uppercase tracking-[0.2em] text-zinc-400 hover:text-white transition-colors duration-200"
            >
              {link.name}
            </Link>
          ))}
        </nav>
      </div>
    </motion.header>
  );
}
