"use client";

import React, { useState, useEffect } from "react";
import { useBookingModal } from "@/context/BookingModalContext";
import { motion, AnimatePresence, Variants, useScroll, useTransform } from "framer-motion";
import { ArrowRight, Play } from "lucide-react";

export default function HeroSection() {
  const { openModal } = useBookingModal();
  const [showMain, setShowMain] = useState(false);
  
  // Magnetic Button Coords
  const [btnCoords1, setBtnCoords1] = useState({ x: 0, y: 0 });
  const [btnCoords2, setBtnCoords2] = useState({ x: 0, y: 0 });

  const { scrollY } = useScroll();
  // Parallax translation for the hands graphic
  const handsY = useTransform(scrollY, [0, 1000], [0, 70]);

  useEffect(() => {
    // Show pre-headline first, then switch to main content
    const timer = setTimeout(() => {
      setShowMain(true);
    }, 3200);
    return () => clearTimeout(timer);
  }, []);

  const handleMouseMove = (
    e: React.MouseEvent<HTMLButtonElement | HTMLAnchorElement>,
    setCoords: React.Dispatch<React.SetStateAction<{ x: number; y: number }>>
  ) => {
    const { clientX, clientY, currentTarget } = e;
    const { left, top, width, height } = currentTarget.getBoundingClientRect();
    const x = (clientX - (left + width / 2)) * 0.35; // 35% attraction
    const y = (clientY - (top + height / 2)) * 0.35;
    setCoords({ x, y });
  };

  const handleMouseLeave = (
    setCoords: React.Dispatch<React.SetStateAction<{ x: number; y: number }>>
  ) => {
    setCoords({ x: 0, y: 0 });
  };

  // Main content variants
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 20, filter: "blur(6px)" },
    visible: {
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      transition: {
        duration: 0.8,
        ease: [0.16, 1, 0.3, 1],
      },
    },
  };

  const wordVariants: Variants = {
    hidden: { opacity: 0, y: 25, filter: "blur(8px)" },
    visible: {
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      transition: {
        duration: 0.8,
        ease: [0.16, 1, 0.3, 1],
      },
    },
  };

  const headlineText = "Book Better Jobs. Not Just More Jobs.";

  return (
    <section className="relative min-h-[95vh] flex flex-col justify-center overflow-hidden border-b border-white/[0.04] px-6 py-24 md:px-8 bg-neutral-950">
      
      {/* Panning Ambient Sapphire Radial Glow */}
      <motion.div 
        animate={{
          x: [0, 40, -40, 0],
          y: [0, -30, 30, 0],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "linear"
        }}
        className="absolute left-[30%] top-[-10%] -translate-x-1/2 w-[70vw] h-[70vw] rounded-full bg-blue-900/10 blur-[120px] pointer-events-none select-none"
      />

      <div className="mx-auto w-full max-w-7xl relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
        
        {/* Left Column: Text & CTAs */}
        <div className="lg:col-span-7 text-left">
          <AnimatePresence mode="wait">
            {!showMain ? (
              /* PRE-HEADLINE EMOTIONAL STATEMENT */
              <motion.div
                key="pre-headline"
                initial={{ opacity: 0, y: 15, filter: "blur(8px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                exit={{ opacity: 0, y: -15, filter: "blur(8px)" }}
                transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                className="py-12"
              >
                <span className="font-serif text-3xl md:text-5xl lg:text-6xl font-light text-neutral-400 leading-snug">
                  Stop buying marketing.
                  <br />
                  <span className="text-white font-normal italic">Start building trust.</span>
                </span>
              </motion.div>
            ) : (
              /* MAIN LANDING CONTENT */
              <motion.div
                key="main-content"
                variants={containerVariants}
                initial="hidden"
                animate="visible"
              >
                {/* Badge */}
                <motion.div variants={itemVariants} className="mb-8">
                  <span className="inline-flex items-center text-[10px] font-bold tracking-[0.25em] text-blue-500 uppercase">
                    Thy Booked &mdash; Connected Growth Operating System
                  </span>
                </motion.div>

                {/* Staggered Word Reveal Headline */}
                <motion.h1 
                  variants={containerVariants}
                  className="font-serif text-5xl md:text-6xl lg:text-7xl font-normal leading-[1.1] tracking-tight text-white mb-8"
                >
                  {headlineText.split(" ").map((word, idx) => (
                    <motion.span
                      key={idx}
                      variants={wordVariants}
                      className={`inline-block mr-[0.2em] ${
                        word.toLowerCase().includes("better") ? "text-blue-500 font-medium glow-text-sapphire" : ""
                      }`}
                    >
                      {word}
                    </motion.span>
                  ))}
                </motion.h1>

                {/* Description */}
                <motion.p
                  variants={itemVariants}
                  className="max-w-xl font-sans text-base md:text-lg text-neutral-400 font-light leading-relaxed mb-12"
                >
                  Reputation, websites, automation, and growth systems for service businesses that want higher-value customers.
                </motion.p>

                {/* CTAs with Magnetic Effect */}
                <motion.div
                  variants={itemVariants}
                  className="flex flex-wrap gap-6 items-center"
                >
                  <motion.button
                    onClick={openModal}
                    onMouseMove={(e) => handleMouseMove(e, setBtnCoords1)}
                    onMouseLeave={() => handleMouseLeave(setBtnCoords1)}
                    animate={{ x: btnCoords1.x, y: btnCoords1.y }}
                    transition={{ type: "spring", stiffness: 150, damping: 15 }}
                    className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-blue-600 px-7 py-4.5 font-sans text-xs font-bold tracking-wider text-white shadow-[0_0_30px_rgba(37,99,235,0.3)] transition-shadow duration-300 hover:shadow-[0_0_40px_rgba(37,99,235,0.5)] cursor-pointer"
                  >
                    Get Your Booking Score
                    <div className="rounded-full bg-white/10 p-1 group-hover:translate-x-1 transition-transform duration-300">
                      <ArrowRight className="h-3.5 w-3.5" />
                    </div>
                    {/* Light Sweep Effect */}
                    <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/10 to-transparent pointer-events-none" />
                  </motion.button>

                  <motion.a
                    href="#why-reviews"
                    onMouseMove={(e) => handleMouseMove(e, setBtnCoords2)}
                    onMouseLeave={() => handleMouseLeave(setBtnCoords2)}
                    animate={{ x: btnCoords2.x, y: btnCoords2.y }}
                    transition={{ type: "spring", stiffness: 150, damping: 15 }}
                    className="group inline-flex items-center gap-2.5 px-6 py-4 font-sans text-xs font-semibold tracking-wider text-neutral-400 hover:text-white transition-colors duration-300"
                  >
                    See How It Works
                    <span className="flex h-8 w-8 items-center justify-center rounded-full border border-neutral-800 group-hover:border-neutral-500 group-hover:text-white transition-all duration-300">
                      <Play className="h-2 w-2 fill-neutral-400 group-hover:fill-white transition-colors duration-300" />
                    </span>
                  </motion.a>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Right Column: Creation of Adam Human & AI Hands */}
        <div className="lg:col-span-4 flex items-center justify-center relative">
          <AnimatePresence>
            {showMain && (
              <motion.div
                style={{ y: handsY }}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                className="relative flex items-center justify-center w-full max-w-[420px] aspect-video md:aspect-square rounded-3xl overflow-hidden border border-white/[0.04] bg-neutral-950/40 shadow-[0_0_50px_rgba(0,0,0,0.5)] group"
              >
                {/* Floating Ambient Glow behind the hands */}
                <div className="absolute inset-0 bg-radial-gradient(circle, rgba(37,99,235,0.06)_0%, transparent_70%) pointer-events-none" />
                
                <img
                  src="/hands_system.png"
                  alt="Connected Growth System - Human and AI Hands"
                  className="w-full h-full object-cover opacity-80 transition-opacity duration-500 group-hover:opacity-95"
                />

                {/* Ambient vignette lines overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/80 via-transparent to-neutral-950/30 pointer-events-none" />
                <div className="absolute inset-0 bg-gradient-to-r from-neutral-950/80 via-transparent to-neutral-950/80 pointer-events-none" />
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Far Right Sidebar Index */}
        <div className="hidden lg:flex lg:col-span-1 flex-col items-end justify-center self-stretch py-12 relative select-none">
          <div className="flex flex-col items-center gap-4">
            <span className="font-sans text-[10px] font-bold tracking-[0.2em] text-neutral-600 uppercase">
              01
            </span>
            <div className="w-[1px] h-32 bg-gradient-to-b from-blue-600 to-transparent" />
          </div>
        </div>
      </div>
    </section>
  );
}
