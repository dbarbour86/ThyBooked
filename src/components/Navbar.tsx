"use client";

import React from "react";
import { useBookingModal } from "@/context/BookingModalContext";
import { ArrowRight } from "lucide-react";

export default function Navbar() {
  const { openModal } = useBookingModal();

  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/[0.06] bg-neutral-950/60 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl h-20 items-center justify-between px-6 md:px-8">
        {/* Logo */}
        <a href="#" className="flex items-center gap-2.5 group">
          <div className="relative flex h-9 w-9 items-center justify-center rounded-lg bg-blue-600 font-sans text-sm font-black text-white shadow-[0_0_15px_rgba(37,99,235,0.4)] transition-transform duration-300 group-hover:scale-105">
            TB
            <div className="absolute inset-0 rounded-lg border border-white/20 animate-pulse" />
          </div>
          <span className="font-sans text-sm font-extrabold tracking-[0.2em] uppercase text-white group-hover:text-blue-400 transition-colors duration-300">
            Thy Booked
          </span>
        </a>

        {/* Desktop Nav Links */}
        <nav className="hidden md:flex items-center gap-8">
          <a
            href="#system"
            className="font-sans text-xs font-semibold tracking-wider text-neutral-400 hover:text-white transition-colors duration-200"
          >
            Why Thy Booked
          </a>
          <a
            href="#flywheel"
            className="font-sans text-xs font-semibold tracking-wider text-neutral-400 hover:text-white transition-colors duration-200"
          >
            Our System
          </a>
          <a
            href="#stuck"
            className="font-sans text-xs font-semibold tracking-wider text-neutral-400 hover:text-white transition-colors duration-200"
          >
            Pricing
          </a>
        </nav>

        {/* CTA Button */}
        <div>
          <button
            onClick={openModal}
            className="relative inline-flex items-center justify-center gap-1.5 overflow-hidden rounded-full bg-blue-600 px-5 py-2.5 font-sans text-xs font-bold tracking-wider text-white shadow-[0_0_20px_rgba(37,99,235,0.25)] transition-all duration-300 hover:bg-blue-500 hover:shadow-[0_0_25px_rgba(37,99,235,0.45)] hover:translate-y-[-1px] active:translate-y-[1px]"
          >
            Get My Booking Score
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </header>
  );
}
