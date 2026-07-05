"use client";

import React from "react";
import { useBookingModal } from "@/context/BookingModalContext";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export default function FinalCTA() {
  const { openModal } = useBookingModal();

  return (
    <section
      id="cta"
      className="relative min-h-[85vh] flex flex-col justify-center overflow-hidden border-b border-white/[0.04] px-6 py-24 md:px-8 bg-neutral-950"
    >
      {/* Background Graphic: Wavy Blue Laser Lines (represent booking leaks) */}
      <div className="absolute inset-x-0 bottom-0 h-[280px] pointer-events-none select-none opacity-40">
        <svg className="w-full h-full" viewBox="0 0 1440 280" fill="none" preserveAspectRatio="none">
          <path
            d="M0,240 C320,180 480,280 800,200 C1120,120 1280,220 1440,160"
            stroke="#2563eb"
            strokeWidth="1.5"
            strokeOpacity="0.4"
          />
          <path
            d="M0,210 C320,240 480,160 800,220 C1120,280 1280,180 1440,240"
            stroke="#4f46e5"
            strokeWidth="1"
            strokeOpacity="0.2"
            strokeDasharray="4 4"
          />
          <path
            d="M0,250 C300,210 500,290 850,230 C1200,170 1300,250 1440,190"
            stroke="#2563eb"
            strokeWidth="3"
            strokeOpacity="0.1"
            className="blur-[6px]"
          />
        </svg>
      </div>

      <div className="mx-auto w-full max-w-7xl relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Sidebar Index */}
        <div className="hidden lg:flex lg:col-span-2 flex-col items-start justify-center self-stretch py-12 relative select-none">
          <div className="flex flex-col items-center gap-4">
            <span className="font-sans text-[10px] font-bold tracking-[0.2em] text-neutral-600 uppercase">
              07
            </span>
            <div className="w-[1px] h-32 bg-gradient-to-b from-blue-600 to-transparent" />
          </div>
        </div>

        {/* Content */}
        <div className="lg:col-span-10 text-center lg:text-left flex flex-col justify-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl"
          >
            <span className="text-[10px] font-bold tracking-[0.25em] text-blue-500 uppercase mb-4 block">
              Free Booking Audit
            </span>
            <h2 className="font-serif text-4xl md:text-6xl font-light text-white mb-6 leading-tight tracking-tight">
              Want to know where your
              <br />
              bookings are leaking?
            </h2>
            <p className="font-sans text-neutral-400 font-light leading-relaxed text-base mb-10 max-w-xl">
              Get your free Booking Score and we’ll show you exactly what’s holding your business back.
            </p>

            <div>
              <button
                onClick={openModal}
                className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-blue-600 px-8 py-4.5 font-sans text-xs font-bold tracking-wider text-white shadow-[0_0_30px_rgba(37,99,235,0.3)] transition-all duration-300 hover:bg-blue-500 hover:shadow-[0_0_35px_rgba(37,99,235,0.5)] hover:scale-[1.02] active:scale-[0.98]"
              >
                Get My Booking Score
                <div className="rounded-full bg-white/10 p-1 group-hover:translate-x-1 transition-transform duration-300">
                  <ArrowRight className="h-3.5 w-3.5" />
                </div>
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
