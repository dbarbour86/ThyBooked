"use client";

import React, { useRef, useState, useEffect } from "react";
import { motion, useScroll, useTransform, useMotionValueEvent, Variants } from "framer-motion";
import {
  Star,
  ShieldCheck,
  Laptop,
  UserCheck,
  MessageSquare,
  CalendarCheck,
  Users,
  TrendingUp,
} from "lucide-react";

// Custom Star-in-Circle icon for Five-Star Review
function StarCircleIcon({ className }: { className?: string }) {
  return (
    <div className={`relative flex items-center justify-center rounded-full border border-current p-1.5 ${className}`}>
      <Star className="h-4 w-4 fill-current" />
    </div>
  );
}

const flywheelStages = [
  { label: "Reviews", icon: Star, color: "text-blue-500", activeColor: "text-blue-400 bg-blue-950/60 border-blue-500/50 shadow-[0_0_30px_rgba(37,99,235,0.5)]" },
  { label: "Trust", icon: ShieldCheck, color: "text-blue-500", activeColor: "text-blue-400 bg-blue-950/60 border-blue-500/50 shadow-[0_0_30px_rgba(37,99,235,0.5)]" },
  { label: "Website", icon: Laptop, color: "text-blue-500", activeColor: "text-blue-400 bg-blue-950/60 border-blue-500/50 shadow-[0_0_30px_rgba(37,99,235,0.5)]" },
  { label: "Lead Capture", icon: UserCheck, color: "text-blue-500", activeColor: "text-blue-400 bg-blue-950/60 border-blue-500/50 shadow-[0_0_30px_rgba(37,99,235,0.5)]" },
  { label: "Follow-Up", icon: MessageSquare, color: "text-blue-500", activeColor: "text-blue-400 bg-blue-950/60 border-blue-500/50 shadow-[0_0_30px_rgba(37,99,235,0.5)]" },
  { label: "Booked Job", icon: CalendarCheck, color: "text-blue-500", activeColor: "text-blue-400 bg-blue-950/60 border-blue-500/50 shadow-[0_0_30px_rgba(37,99,235,0.5)]" },
  { label: "Five-Star Review", icon: StarCircleIcon, color: "text-blue-500", activeColor: "text-blue-400 bg-blue-950/60 border-blue-500/50 shadow-[0_0_30px_rgba(37,99,235,0.5)]" },
  { label: "Referral", icon: Users, color: "text-blue-500", activeColor: "text-blue-400 bg-blue-950/60 border-blue-500/50 shadow-[0_0_30px_rgba(37,99,235,0.5)]" },
  { label: "Growth", icon: TrendingUp, color: "text-emerald-500", activeColor: "text-emerald-400 bg-emerald-950/60 border-emerald-500/50 shadow-[0_0_30px_rgba(16,185,129,0.5)]", isGrowth: true },
];

export default function Flywheel() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isDesktop, setIsDesktop] = useState(true);

  useEffect(() => {
    const checkSize = () => {
      setIsDesktop(window.innerWidth >= 1024);
    };
    checkSize();
    window.addEventListener("resize", checkSize);
    return () => window.removeEventListener("resize", checkSize);
  }, []);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  // Slow, atmospheric rotation (-50 to 50 deg)
  const rotation = useTransform(scrollYProgress, [0, 1], [-50, 50]);
  const inverseRotation = useTransform(rotation, (r) => -r);

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    // Map the scroll zone (0.2 to 0.8) to active index
    const startRange = 0.25;
    const endRange = 0.75;
    if (latest < startRange) {
      setActiveIndex(0);
    } else if (latest > endRange) {
      setActiveIndex(8);
    } else {
      const progress = (latest - startRange) / (endRange - startRange);
      const index = Math.min(Math.floor(progress * 9), 8);
      setActiveIndex(index);
    }
  });

  // 3x Larger Dimensions
  const viewSize = isDesktop ? 680 : 340;
  const center = viewSize / 2;
  const radius = isDesktop ? 275 : 135;
  const activeAngle = (activeIndex * 40 - 90) * (Math.PI / 180);
  
  const activeX = center + Math.cos(activeAngle) * radius;
  const activeY = center + Math.sin(activeAngle) * radius;

  return (
    <section
      ref={containerRef}
      id="flywheel"
      className="relative min-h-screen flex flex-col justify-center border-b border-white/[0.04] px-6 cinematic-spacing-y md:px-8 bg-neutral-950"
    >
      <div className="mx-auto w-full max-w-7xl relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
        {/* Sidebar Index */}
        <div className="hidden lg:flex lg:col-span-1 flex-col items-start justify-center self-stretch py-12 relative select-none">
          <div className="flex flex-col items-center gap-4">
            <span className="font-sans text-[10px] font-bold tracking-[0.2em] text-neutral-600 uppercase">
              04
            </span>
            <div className="w-[1px] h-32 bg-gradient-to-b from-blue-600 to-transparent" />
          </div>
        </div>

        {/* 3x Larger Wheel Container */}
        <div className="lg:col-span-7 flex items-center justify-center relative py-12">
          <div 
            style={{ width: viewSize, height: viewSize }} 
            className="relative flex items-center justify-center transition-all duration-300"
          >
            {/* Concentric System Rings */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox={`0 0 ${viewSize} ${viewSize}`}>
              {/* Outer Dashed Orbit */}
              <circle
                cx="50%"
                cy="50%"
                r={radius}
                fill="none"
                stroke="url(#flywheel-gradient)"
                strokeWidth="1.5"
                strokeDasharray="6 12"
                className="opacity-25"
              />
              
              {/* Inner Track Orbit */}
              <circle
                cx="50%"
                cy="50%"
                r={radius - 40}
                fill="none"
                stroke="rgba(255,255,255,0.02)"
                strokeWidth="1"
              />

              {/* Dynamic laser connecting beam from active node to center */}
              <line
                x1={center}
                y1={center}
                x2={activeX}
                y2={activeY}
                stroke={activeIndex === 8 ? "#10b981" : "#2563eb"}
                strokeWidth="1.5"
                className="opacity-40 transition-colors duration-300"
              />
              
              <circle
                cx={activeX}
                cy={activeY}
                r="12"
                fill="none"
                stroke={activeIndex === 8 ? "rgba(16,185,129,0.3)" : "rgba(37,99,235,0.3)"}
                strokeWidth="1.5"
                className="animate-ping"
              />

              <defs>
                <linearGradient id="flywheel-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#2563eb" />
                  <stop offset="100%" stopColor="#10b981" />
                </linearGradient>
              </defs>
            </svg>

            {/* Glowing System Center Core */}
            <div className="absolute z-20 text-center w-[160px] h-[160px] md:w-[260px] md:h-[260px] rounded-full bg-neutral-950 border border-white/[0.06] flex flex-col justify-center items-center px-6 shadow-[inset_0_0_40px_rgba(255,255,255,0.02)]">
              <h3 className="font-serif text-lg md:text-2xl font-light leading-snug text-neutral-300">
                More Trust.
              </h3>
              <h3 className="font-serif text-lg md:text-2xl font-light leading-snug text-blue-500 glow-text-sapphire mt-1">
                Better Bookings.
              </h3>
              <h3 className="font-serif text-lg md:text-2xl font-light leading-snug text-emerald-400 glow-text-emerald mt-1">
                Higher Revenue.
              </h3>
            </div>

            {/* Rotating Nodes */}
            <motion.div
              style={{ rotate: rotation }}
              className="absolute inset-0 flex items-center justify-center"
            >
              {flywheelStages.map((stage, idx) => {
                const angle = (idx * 40 - 90) * (Math.PI / 180);
                const isActive = idx === activeIndex;
                const Icon = stage.icon;

                // Position styles based on trigonometric calculation
                const xPos = Math.cos(angle) * radius;
                const yPos = Math.sin(angle) * radius;

                return (
                  <div
                    key={stage.label}
                    className="absolute"
                    style={{
                      transform: `translate(${xPos}px, ${yPos}px)`,
                    }}
                  >
                    <motion.div
                      style={{ rotate: inverseRotation }}
                      className={`relative flex h-10 w-10 md:h-14 md:w-14 items-center justify-center rounded-2xl border border-white/[0.04] bg-neutral-900/90 text-neutral-400 transition-all duration-300 cursor-pointer ${
                        isActive ? stage.activeColor : "hover:border-white/10"
                      }`}
                    >
                      {stage.isGrowth ? (
                        <Icon className="h-5 w-5 stroke-[1.75]" />
                      ) : idx === 6 ? (
                        <Icon />
                      ) : (
                        <Icon className="h-5 w-5 stroke-[1.75]" />
                      )}

                      {/* Subtle floating name when active */}
                      {isActive && (
                        <motion.div
                          initial={{ opacity: 0, y: 5 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="absolute top-[-36px] left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md bg-neutral-900 border border-white/10 px-2.5 py-1 text-[9px] font-bold tracking-widest text-white uppercase shadow-xl"
                        >
                          {stage.label}
                        </motion.div>
                      )}
                    </motion.div>
                  </div>
                );
              })}
            </motion.div>
          </div>
        </div>

        {/* Right Details Description */}
        <div className="lg:col-span-4 flex flex-col justify-center text-left">
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-[10px] font-bold tracking-[0.25em] text-blue-500 uppercase mb-4 block">
              Continuous Optimization
            </span>
            <h2 className="font-serif text-4xl md:text-5xl font-light text-white mb-6 leading-tight tracking-tight">
              A system that
              <br />
              never stops.
            </h2>
            <p className="font-sans text-neutral-400 font-light leading-relaxed text-sm md:text-base max-w-sm">
              Every happy customer fuels the next one. We connect the entire journey so you can stay booked, build a reputation that compounds, and grow with confidence.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
