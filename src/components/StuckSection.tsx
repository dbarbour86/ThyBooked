"use client";

import React, { useState } from "react";
import { useBookingModal } from "@/context/BookingModalContext";
import { motion, Variants } from "framer-motion";
import { MessageSquare, Laptop, TrendingUp, ArrowUpRight } from "lucide-react";

const stuckCards = [
  {
    category: "REPUTATION",
    problem: "My reviews are weak",
    icon: MessageSquare,
    accentColor: "group-hover:border-blue-500/20 group-hover:shadow-[0_0_40px_rgba(37,99,235,0.06)]",
    iconColor: "text-blue-500",
    buttonColor: "border-blue-500/30 text-blue-500 group-hover:bg-blue-500 group-hover:text-white",
  },
  {
    category: "BOOKING",
    problem: "My website doesn't convert",
    icon: Laptop,
    accentColor: "group-hover:border-blue-500/20 group-hover:shadow-[0_0_40px_rgba(37,99,235,0.06)]",
    iconColor: "text-blue-500",
    buttonColor: "border-blue-500/30 text-blue-500 group-hover:bg-blue-500 group-hover:text-white",
  },
  {
    category: "GROWTH",
    problem: "I want better customers",
    icon: TrendingUp,
    accentColor: "group-hover:border-emerald-500/20 group-hover:shadow-[0_0_40px_rgba(16,185,129,0.06)]",
    iconColor: "text-emerald-500",
    buttonColor: "border-emerald-500/30 text-emerald-500 group-hover:bg-emerald-500 group-hover:text-white",
    isGrowth: true,
  },
];

export default function StuckSection() {
  const { openModal } = useBookingModal();

  // Magnetic coordinates for each of the 3 cards
  const [cardOffsets, setCardOffsets] = useState([
    { x: 0, y: 0 },
    { x: 0, y: 0 },
    { x: 0, y: 0 },
  ]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>, index: number) => {
    const { clientX, clientY, currentTarget } = e;
    const { left, top, width, height } = currentTarget.getBoundingClientRect();
    // Heavy card lift factor (12% attraction)
    const x = (clientX - (left + width / 2)) * 0.12;
    const y = (clientY - (top + height / 2)) * 0.12;
    
    setCardOffsets((prev) => {
      const next = [...prev];
      next[index] = { x, y };
      return next;
    });
  };

  const handleMouseLeave = (index: number) => {
    setCardOffsets((prev) => {
      const next = [...prev];
      next[index] = { x: 0, y: 0 };
      return next;
    });
  };

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const cardVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: [0.16, 1, 0.3, 1],
      },
    },
  };

  return (
    <section
      id="stuck"
      className="relative min-h-[90vh] flex flex-col justify-center border-b border-white/[0.04] px-6 cinematic-spacing-y md:px-8 bg-neutral-950/20"
    >
      <div className="mx-auto w-full max-w-7xl relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Sidebar Index */}
        <div className="hidden lg:flex lg:col-span-2 flex-col items-start justify-center self-stretch py-12 relative select-none">
          <div className="flex flex-col items-center gap-4">
            <span className="font-sans text-[10px] font-bold tracking-[0.2em] text-neutral-600 uppercase">
              05
            </span>
            <div className="w-[1px] h-32 bg-gradient-to-b from-blue-600 to-transparent" />
          </div>
        </div>

        {/* Content */}
        <div className="lg:col-span-10 flex flex-col">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="mb-16 text-center lg:text-left"
          >
            <h2 className="font-serif text-3xl md:text-5xl font-light text-white tracking-tight">
              Pick where you’re stuck.
            </h2>
          </motion.div>

          {/* Cards Grid */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-10%" }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            {stuckCards.map((card, idx) => {
              const Icon = card.icon;
              const offset = cardOffsets[idx];

              return (
                <motion.div
                  key={card.category}
                  variants={cardVariants}
                  onMouseMove={(e) => handleMouseMove(e, idx)}
                  onMouseLeave={() => handleMouseLeave(idx)}
                  animate={{ x: offset.x, y: offset.y }}
                  transition={{ type: "spring", stiffness: 120, damping: 18 }}
                  onClick={() => openModal()}
                  className={`group relative cursor-pointer rounded-3xl border border-white/[0.05] bg-neutral-900/35 p-8 md:p-10 transition-shadow duration-300 ${card.accentColor} flex flex-col justify-between h-[340px] shadow-[inset_0_0_20px_rgba(255,255,255,0.01)]`}
                >
                  {/* Top: Icon + Label */}
                  <div>
                    <div className={`mb-8 flex h-14 w-14 items-center justify-center rounded-2xl bg-neutral-950 border border-white/[0.04] ${card.iconColor} transition-transform duration-300 group-hover:scale-105`}>
                      <Icon className="h-6 w-6 stroke-[1.75]" />
                    </div>
                    <span className={`text-[10px] font-bold tracking-[0.25em] uppercase opacity-50 group-hover:opacity-100 transition-opacity duration-300 ${card.iconColor}`}>
                      {card.category}
                    </span>
                    <h3 className="font-serif text-2xl md:text-3xl font-light leading-tight text-white mt-4 transition-colors duration-300">
                      {card.problem}.
                    </h3>
                  </div>

                  {/* Bottom: Action Arrow */}
                  <div className="flex justify-end">
                    <div className={`flex h-12 w-12 items-center justify-center rounded-full border border-white/10 transition-all duration-300 ${card.buttonColor}`}>
                      <ArrowUpRight className="h-5 w-5 group-hover:rotate-45 transition-transform duration-300" />
                    </div>
                  </div>

                  {/* Glass shimmer overlay */}
                  <div className="absolute inset-0 rounded-3xl bg-white/[0.01] opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
