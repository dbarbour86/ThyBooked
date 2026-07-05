"use client";

import React from "react";
import { motion, Variants } from "framer-motion";

export default function Philosophy() {
  const containerVariants: Variants = {
    hidden: { opacity: 0, y: 35 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 1.2,
        ease: [0.16, 1, 0.3, 1],
      },
    },
  };

  const textGlowVariants: Variants = {
    hidden: { textShadow: "0 0 0px rgba(37,99,235,0)" },
    visible: {
      textShadow: "0 0 25px rgba(37,99,235,0.45)",
      transition: {
        delay: 1.2,
        duration: 0.8,
      },
    },
  };

  return (
    <section
      id="philosophy"
      className="relative min-h-[85vh] flex flex-col justify-center border-b border-white/[0.04] px-6 cinematic-spacing-y md:px-8 bg-neutral-950"
    >
      <div className="mx-auto w-full max-w-7xl relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Sidebar Index */}
        <div className="hidden lg:flex lg:col-span-2 flex-col items-start justify-center self-stretch py-12 relative select-none">
          <div className="flex flex-col items-center gap-4">
            <span className="font-sans text-[10px] font-bold tracking-[0.2em] text-neutral-600 uppercase">
              06
            </span>
            <div className="w-[1px] h-32 bg-gradient-to-b from-blue-600 to-transparent" />
          </div>
        </div>

        {/* Philosophy Copy */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-15%" }}
          className="lg:col-span-10 text-center lg:text-left"
        >
          <h2 className="font-serif text-4xl md:text-6xl lg:text-7xl font-light leading-[1.1] text-white tracking-tight max-w-4xl">
            We don’t build websites.
            <br />
            We build businesses
            <br />
            that{" "}
            <motion.span
              variants={textGlowVariants}
              className="text-blue-500 font-normal italic relative inline-block pb-2 select-text"
            >
              stay booked
              
              {/* Handwritten Underline SVG */}
              <svg
                className="absolute left-0 bottom-0 w-full h-[12px] pointer-events-none overflow-visible"
                viewBox="0 0 100 12"
                fill="none"
                preserveAspectRatio="none"
              >
                <motion.path
                  d="M2,8 C35,2 65,10 98,4 C80,8 40,8 10,10"
                  stroke="#2563eb"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  initial={{ pathLength: 0 }}
                  whileInView={{ pathLength: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1], delay: 0.3 }}
                />
              </svg>
            </motion.span>
            .
          </h2>
        </motion.div>
      </div>
    </section>
  );
}
