"use client";

import React from "react";
import { motion, Variants } from "framer-motion";
import {
  Star,
  Laptop,
  MessageSquare,
  CalendarCheck,
  Users,
  TrendingUp,
  ArrowRight,
} from "lucide-react";

// Custom Star-in-Circle icon for Five-Star Review
function StarCircleIcon({ className }: { className?: string }) {
  return (
    <div className={`relative flex items-center justify-center rounded-full border border-current p-1.5 ${className}`}>
      <Star className="h-4 w-4 fill-current" />
    </div>
  );
}

const chainSteps = [
  { label: "Reviews", icon: Star, color: "text-blue-500", glow: "shadow-[0_0_20px_rgba(37,99,235,0.35)]" },
  { label: "Website", icon: Laptop, color: "text-blue-500", glow: "shadow-[0_0_20px_rgba(37,99,235,0.35)]" },
  { label: "Follow-Up", icon: MessageSquare, color: "text-blue-500", glow: "shadow-[0_0_20px_rgba(37,99,235,0.35)]" },
  { label: "Booked Job", icon: CalendarCheck, color: "text-blue-500", glow: "shadow-[0_0_20px_rgba(37,99,235,0.35)]" },
  { label: "Five-Star Review", icon: StarCircleIcon, color: "text-blue-500", glow: "shadow-[0_0_20px_rgba(37,99,235,0.35)]" },
  { label: "Referral", icon: Users, color: "text-blue-500", glow: "shadow-[0_0_20px_rgba(37,99,235,0.35)]" },
  { label: "Growth", icon: TrendingUp, color: "text-emerald-500", glow: "shadow-[0_0_20px_rgba(16,185,129,0.35)]", isGrowth: true },
];

export default function TrustChain() {
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 15, scale: 0.95 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.6,
        ease: "easeOut",
      },
    },
  };

  const arrowVariants: Variants = {
    hidden: { opacity: 0, scaleX: 0 },
    visible: {
      opacity: 0.4,
      scaleX: 1,
      transition: {
        duration: 0.5,
        ease: "easeOut",
      },
    },
  };

  return (
    <section className="relative min-h-[85vh] flex flex-col justify-center border-b border-white/[0.04] px-6 cinematic-spacing-y md:px-8 bg-neutral-950/40">
      <div className="mx-auto w-full max-w-7xl relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Sidebar Index */}
        <div className="hidden lg:flex lg:col-span-2 flex-col items-start justify-center self-stretch py-12 relative select-none">
          <div className="flex flex-col items-center gap-4">
            <span className="font-sans text-[10px] font-bold tracking-[0.2em] text-neutral-600 uppercase">
              03
            </span>
            <div className="w-[1px] h-32 bg-gradient-to-b from-blue-600 to-transparent" />
          </div>
        </div>

        {/* Content */}
        <div className="lg:col-span-10 flex flex-col justify-center text-center lg:text-left">
          {/* Header */}
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="font-serif text-3xl md:text-5xl font-light text-white mb-16 tracking-tight"
          >
            Trust creates bookings.
          </motion.h2>

          {/* Horizontal Chain Flow */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-10%" }}
            className="flex flex-wrap lg:flex-nowrap justify-between items-center gap-y-12 gap-x-2 md:gap-x-4 max-w-5xl"
          >
            {chainSteps.map((step, idx) => {
              const Icon = step.icon;
              const isLast = idx === chainSteps.length - 1;

              return (
                <React.Fragment key={step.label}>
                  {/* Node */}
                  <motion.div
                    variants={itemVariants}
                    className="flex flex-col items-center gap-3.5 group cursor-pointer"
                  >
                    <div
                      className={`relative flex h-14 w-14 items-center justify-center rounded-2xl bg-neutral-900 border border-white/5 transition-all duration-500 group-hover:scale-105 ${step.color} ${step.glow} border-white/10`}
                    >
                      {step.isGrowth ? (
                        <Icon className="h-6 w-6 stroke-[1.75] filter drop-shadow-[0_0_8px_rgba(16,185,129,0.5)]" />
                      ) : idx === 4 ? (
                        // Render StarCircle icon
                        <Icon className="stroke-[1.75]" />
                      ) : (
                        <Icon className="h-5 w-5 stroke-[1.75] filter drop-shadow-[0_0_8px_rgba(37,99,235,0.5)]" />
                      )}
                      
                      {/* Subtle hover background overlay */}
                      <div className="absolute inset-0 rounded-2xl bg-white/[0.02] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    </div>

                    <span className="font-sans text-[11px] font-bold tracking-widest uppercase text-neutral-400 group-hover:text-white transition-colors duration-300">
                      {step.label}
                    </span>
                  </motion.div>

                  {/* Connecting Line with flowing energy */}
                  {!isLast && (
                    <motion.div
                      variants={arrowVariants}
                      className="hidden md:flex items-center justify-center w-8 lg:w-16 h-8 origin-left select-none"
                    >
                      <svg className="w-full h-2 overflow-visible" viewBox="0 0 60 8" fill="none">
                        {/* Static dim background track */}
                        <path d="M0,4 L56,4" stroke="rgba(255, 255, 255, 0.05)" strokeWidth="1.5" />
                        {/* Flowing highlighted line */}
                        <path
                          d="M0,4 L56,4 M50,1 L56,4 L50,7"
                          stroke={idx === 5 ? "#10b981" : "#2563eb"}
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeDasharray="6 6"
                          className="animate-flow-dash"
                        />
                      </svg>
                    </motion.div>
                  )}
                </React.Fragment>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
