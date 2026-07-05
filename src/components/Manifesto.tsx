"use client";

import React from "react";
import { motion, Variants } from "framer-motion";

export default function Manifesto() {
  const lineVariants: Variants = {
    hidden: { opacity: 0, y: 30, filter: "blur(4px)" },
    visible: {
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      transition: {
        duration: 1,
        ease: [0.16, 1, 0.3, 1],
      },
    },
  };

  const containerVariants: Variants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  return (
    <section
      id="why-reviews"
      className="relative min-h-[90vh] flex flex-col justify-center border-b border-white/[0.04] px-6 cinematic-spacing-y md:px-8 bg-neutral-950/20"
    >
      <div className="mx-auto w-full max-w-7xl relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Sidebar Index */}
        <div className="hidden lg:flex lg:col-span-2 flex-col items-start justify-center self-start pt-4 relative select-none">
          <div className="flex flex-col items-center gap-4">
            <span className="font-sans text-[10px] font-bold tracking-[0.25em] text-blue-500 uppercase">
              Manifesto
            </span>
            <div className="w-[1px] h-32 bg-gradient-to-b from-blue-600 to-transparent" />
          </div>
        </div>

        {/* Manifesto Copy */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-15%" }}
          className="lg:col-span-10 flex flex-col gap-12 md:gap-16 text-left"
        >
          {/* Subheader */}
          <motion.div variants={lineVariants}>
            <span className="text-[10px] font-bold tracking-[0.3em] text-blue-500 uppercase block mb-3">
              Why Reviews First?
            </span>
            <h2 className="font-serif text-5xl md:text-7xl font-light text-white tracking-tight leading-none">
              Most agencies build websites.
              <br />
              We build <span className="text-blue-500 font-normal italic relative">
                trust
                <span className="absolute left-0 bottom-1 w-full h-[1px] bg-blue-500/30 blur-[1px]" />
              </span>.
            </h2>
          </motion.div>

          {/* Central Point */}
          <motion.div variants={lineVariants}>
            <h3 className="font-serif text-3xl md:text-5xl font-light text-neutral-400 leading-snug tracking-tight max-w-4xl">
              Trust sells before websites ever do.
            </h3>
          </motion.div>

          {/* Connected Flow */}
          <motion.div 
            variants={containerVariants}
            className="flex flex-col gap-4 font-serif text-2xl md:text-4xl lg:text-5xl font-light leading-tight text-neutral-300 max-w-5xl"
          >
            {[
              "Reviews create trust.",
              "Trust creates clicks.",
              "Clicks become calls.",
              "Calls become booked jobs.",
              "Booked jobs create more reviews.",
            ].map((text, idx) => (
              <motion.div
                key={idx}
                variants={lineVariants}
                className="flex items-center gap-4 group"
              >
                <span className="font-sans text-[10px] font-bold text-neutral-600 tracking-wider w-8 select-none">
                  0{idx + 1}
                </span>
                <span className="group-hover:text-blue-400 transition-colors duration-300">
                  {text}
                </span>
              </motion.div>
            ))}
          </motion.div>

          {/* Conclusion */}
          <motion.p
            variants={lineVariants}
            className="font-sans text-neutral-400 font-light text-base md:text-lg leading-relaxed max-w-2xl"
          >
            Then the flywheel starts. A cycle that compounds value, booking higher-ticket work from customers who hire you for who you are, not just your availability.
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
}
