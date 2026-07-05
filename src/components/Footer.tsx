"use client";

import React from "react";
import { useBookingModal } from "@/context/BookingModalContext";
import { ArrowRight } from "lucide-react";

export default function Footer() {
  const { openModal } = useBookingModal();

  return (
    <footer className="w-full border-t border-white/[0.04] bg-neutral-950 px-6 py-12 md:px-8">
      {/* Pre-Footer Emotional CTA Chapter */}
      <div className="mx-auto max-w-4xl text-center py-24 md:py-36 border-b border-white/[0.04] mb-12">
        <span className="text-[10px] font-bold tracking-[0.3em] text-blue-500 uppercase block mb-4">
          Ready?
        </span>
        
        <h2 className="font-serif text-4xl md:text-6xl font-light text-white mb-8 tracking-tight leading-tight">
          Let’s build a business
          <br />
          that <span className="text-blue-500 font-normal italic">stays booked</span>.
        </h2>

        <button
          onClick={openModal}
          className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-blue-600 px-8 py-4.5 font-sans text-xs font-bold tracking-wider text-white shadow-[0_0_30px_rgba(37,99,235,0.3)] transition-shadow duration-300 hover:shadow-[0_0_40px_rgba(37,99,235,0.5)] cursor-pointer"
        >
          Get My Booking Score
          <div className="rounded-full bg-white/10 p-1 group-hover:translate-x-1 transition-transform duration-300">
            <ArrowRight className="h-3.5 w-3.5" />
          </div>
          {/* Shimmer sweep */}
          <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/10 to-transparent pointer-events-none" />
        </button>
      </div>

      {/* Footer Navigation & Credentials */}
      <div className="mx-auto max-w-7xl flex flex-col md:flex-row items-center justify-between gap-8 pt-4">
        {/* Left: Logo */}
        <div className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-600 font-sans text-xs font-black text-white shadow-[0_0_12px_rgba(37,99,235,0.3)]">
            TB
          </div>
          <span className="font-sans text-xs font-extrabold tracking-[0.2em] uppercase text-white">
            Thy Booked
          </span>
        </div>

        {/* Center: Links */}
        <nav className="flex flex-wrap justify-center items-center gap-x-8 gap-y-4">
          <a
            href="#why-reviews"
            className="font-sans text-[11px] font-medium tracking-wider text-neutral-500 hover:text-neutral-300 transition-colors duration-200"
          >
            Why Thy Booked
          </a>
          <a
            href="#flywheel"
            className="font-sans text-[11px] font-medium tracking-wider text-neutral-500 hover:text-neutral-300 transition-colors duration-200"
          >
            Our System
          </a>
          <a
            href="#stuck"
            className="font-sans text-[11px] font-medium tracking-wider text-neutral-500 hover:text-neutral-300 transition-colors duration-200"
          >
            Pricing
          </a>
          <a
            href="#philosophy"
            className="font-sans text-[11px] font-medium tracking-wider text-neutral-500 hover:text-neutral-300 transition-colors duration-200"
          >
            About
          </a>
          <a
            href="#why-reviews"
            className="font-sans text-[11px] font-medium tracking-wider text-neutral-500 hover:text-neutral-300 transition-colors duration-200"
          >
            Contact
          </a>
        </nav>

        {/* Right: Social Icons */}
        <div className="flex items-center gap-4">
          <a
            href="#"
            className="flex h-8 w-8 items-center justify-center rounded-full border border-white/5 bg-neutral-900/60 text-neutral-500 hover:text-white hover:border-white/10 transition-all duration-200"
            aria-label="Facebook"
          >
            <svg className="h-3.5 w-3.5 fill-current" viewBox="0 0 24 24">
              <path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z"/>
            </svg>
          </a>
          <a
            href="#"
            className="flex h-8 w-8 items-center justify-center rounded-full border border-white/5 bg-neutral-900/60 text-neutral-500 hover:text-white hover:border-white/10 transition-all duration-200"
            aria-label="Instagram"
          >
            <svg className="h-3.5 w-3.5 stroke-current fill-none" viewBox="0 0 24 24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
              <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
              <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
            </svg>
          </a>
          <a
            href="#"
            className="flex h-8 w-8 items-center justify-center rounded-full border border-white/5 bg-neutral-900/60 text-neutral-500 hover:text-white hover:border-white/10 transition-all duration-200"
            aria-label="Chat"
          >
            <svg className="h-3.5 w-3.5 fill-current" viewBox="0 0 24 24">
              <path d="M20 2H4c-1.1 0-1.99.9-1.99 2L2 22l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2z"/>
            </svg>
          </a>
        </div>
      </div>
      
      {/* Bottom Copyright details */}
      <div className="mx-auto max-w-7xl mt-8 pt-8 border-t border-white/[0.02] flex flex-col md:flex-row items-center justify-between gap-4">
        <span className="font-sans text-[10px] text-neutral-600 tracking-wider">
          © {new Date().getFullYear()} THY BOOKED. All rights reserved.
        </span>
        <span className="font-sans text-[10px] text-neutral-600 tracking-wider">
          Designed for elite local service companies.
        </span>
      </div>
    </footer>
  );
}
