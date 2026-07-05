"use client";

import React, { useState, useEffect } from "react";
import { useBookingModal } from "@/context/BookingModalContext";
import { motion, AnimatePresence } from "framer-motion";
import { X, Star, ChevronRight, ChevronLeft, ShieldCheck, AlertCircle, Sparkles, CheckCircle2 } from "lucide-react";

export default function BookingScoreModal() {
  const { isOpen, closeModal } = useBookingModal();
  const [step, setStep] = useState(1);
  
  // Quiz State
  const [reviewStars, setReviewStars] = useState(4.2);
  const [reviewsCount, setReviewsCount] = useState(15);
  const [hasWebsite, setHasWebsite] = useState("");
  const [bookingSoftware, setBookingSoftware] = useState("");
  const [followUpSpeed, setFollowUpSpeed] = useState("");
  const [jobValue, setJobValue] = useState("");
  const [leadVolume, setLeadVolume] = useState("");
  
  // Lead Info State
  const [bizName, setBizName] = useState("");
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [animatedOpportunity, setAnimatedOpportunity] = useState(0);

  const totalSteps = 6;

  // Constants mapping options to numerical values
  const getJobValNumeric = () => {
    if (jobValue === "low") return 150;
    if (jobValue === "mid") return 600;
    if (jobValue === "high") return 2000;
    if (jobValue === "premium") return 5000;
    return 600;
  };

  const getLeadsNumeric = () => {
    if (leadVolume === "low") return 5;
    if (leadVolume === "mid") return 30;
    if (leadVolume === "high") return 100;
    if (leadVolume === "premium") return 250;
    return 30;
  };

  // Calculations for final scores
  const getAuditDetails = () => {
    let trustScore = 10;
    let websiteScore = 10;
    let automationScore = 10;
    let captureScore = 10;
    let leakageRate = 0;

    // Reputation
    if (reviewStars < 4.5) {
      trustScore -= 4;
      leakageRate += 15;
    }
    if (reviewsCount < 30) {
      trustScore -= 3;
      leakageRate += 10;
    }

    // Website
    if (hasWebsite === "poor") {
      websiteScore -= 5;
      leakageRate += 15;
    } else if (hasWebsite === "none") {
      websiteScore -= 8;
      leakageRate += 25;
    }

    // Booking software
    if (bookingSoftware === "none") {
      captureScore -= 6;
      leakageRate += 10;
    } else if (bookingSoftware === "simple") {
      captureScore -= 3;
      leakageRate += 5;
    }

    // Follow-up
    if (followUpSpeed === "none") {
      automationScore -= 7;
      leakageRate += 25;
    } else if (followUpSpeed === "manual") {
      automationScore -= 3;
      leakageRate += 15;
    }

    const calculatedOpportunity = Math.floor(
      getLeadsNumeric() * 12 * getJobValNumeric() * (leakageRate / 100)
    );

    const overallScore = Math.max(
      Math.floor((trustScore + websiteScore + automationScore + captureScore) * 2.5),
      25
    );

    return {
      trustScore,
      websiteScore,
      automationScore,
      captureScore,
      overallScore,
      calculatedOpportunity,
    };
  };

  const audit = getAuditDetails();

  // Dynamic count-up for Revenue Opportunity
  useEffect(() => {
    if (step === 7) {
      let start = 0;
      const end = audit.calculatedOpportunity;
      const duration = 1800; // 1.8 seconds
      const startTime = performance.now();

      const update = (now: number) => {
        const elapsed = now - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const easeProgress = 1 - Math.pow(1 - progress, 3); // Ease-out cubic
        setAnimatedOpportunity(Math.floor(easeProgress * (end - start) + start));

        if (progress < 1) {
          requestAnimationFrame(update);
        }
      };

      requestAnimationFrame(update);
    }
  }, [step, audit.calculatedOpportunity]);

  if (!isOpen) return null;

  const handleNext = () => {
    if (step < totalSteps) setStep(step + 1);
  };

  const handlePrev = () => {
    if (step > 1) setStep(step - 1);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setStep(7); // Show results
    }, 1500);
  };

  const handleReset = () => {
    setStep(1);
    setReviewStars(4.2);
    setReviewsCount(15);
    setHasWebsite("");
    setBookingSoftware("");
    setFollowUpSpeed("");
    setJobValue("");
    setLeadVolume("");
    setBizName("");
    setFullName("");
    setEmail("");
    setPhone("");
    setAnimatedOpportunity(0);
    closeModal();
  };

  const renderGaugeBlocks = (score: number) => {
    // Score is 1 to 10
    const val = Math.max(1, Math.min(10, Math.floor(score)));
    const filled = "█".repeat(val);
    const empty = "░".repeat(10 - val);
    return (
      <span className="font-mono text-sm tracking-wider text-blue-500 font-bold">
        {filled}
        <span className="text-neutral-800">{empty}</span>
      </span>
    );
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-6 overflow-y-auto">
      {/* Dark Blur Backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={closeModal}
        className="fixed inset-0 bg-neutral-950/80 backdrop-blur-md"
      />

      {/* Modal Card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96, y: 15 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 w-full max-w-2xl rounded-3xl border border-white/[0.08] bg-neutral-900/90 backdrop-blur-2xl p-6 md:p-10 shadow-2xl text-left"
      >
        {/* Close Button */}
        <button
          onClick={closeModal}
          className="absolute top-6 right-6 p-2 rounded-full border border-white/10 text-neutral-400 hover:text-white hover:bg-white/5 transition-all duration-200"
        >
          <X className="h-4 w-4" />
        </button>

        {/* Progress indicators */}
        {step <= totalSteps && (
          <div className="mb-8 pr-12">
            <span className="font-sans text-[10px] font-bold tracking-[0.25em] text-blue-500 uppercase">
              Assessment Questionnaire &bull; Step {step} of {totalSteps}
            </span>
            <div className="mt-2.5 h-[2px] w-full bg-white/5 rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-blue-500 shadow-[0_0_10px_rgba(37,99,235,0.5)]"
                initial={{ width: 0 }}
                animate={{ width: `${(step / totalSteps) * 100}%` }}
                transition={{ duration: 0.3 }}
              />
            </div>
          </div>
        )}

        <AnimatePresence mode="wait">
          {/* STEP 1: REVIEWS */}
          {step === 1 && (
            <motion.div
              key="q1"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
            >
              <h3 className="font-serif text-2xl md:text-3xl font-light text-white mb-6 leading-tight">
                What does your current Google reputation profile look like?
              </h3>
              
              <div className="space-y-6 my-4">
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <label className="font-sans text-xs font-semibold text-neutral-400 uppercase tracking-wider">
                      Google Rating
                    </label>
                    <span className="flex items-center gap-1 font-sans text-sm font-bold text-white">
                      <Star className="h-4 w-4 fill-yellow-500 text-yellow-500" />
                      {reviewStars.toFixed(1)} Stars
                    </span>
                  </div>
                  <input
                    type="range"
                    min="1.0"
                    max="5.0"
                    step="0.1"
                    value={reviewStars}
                    onChange={(e) => setReviewStars(parseFloat(e.target.value))}
                    className="w-full h-1 bg-white/10 rounded-lg appearance-none cursor-pointer accent-blue-500"
                  />
                </div>

                <div>
                  <div className="flex justify-between items-center mb-2">
                    <label className="font-sans text-xs font-semibold text-neutral-400 uppercase tracking-wider">
                      Total Reviews
                    </label>
                    <span className="font-sans text-sm font-bold text-white">
                      {reviewsCount >= 100 ? "100+ Reviews" : `${reviewsCount} Reviews`}
                    </span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="100"
                    step="1"
                    value={reviewsCount}
                    onChange={(e) => setReviewsCount(parseInt(e.target.value))}
                    className="w-full h-1 bg-white/10 rounded-lg appearance-none cursor-pointer accent-blue-500"
                  />
                </div>
              </div>

              <div className="mt-8 flex justify-end">
                <button
                  onClick={handleNext}
                  className="flex items-center gap-1 bg-blue-600 hover:bg-blue-500 text-white font-sans text-xs font-bold tracking-wider uppercase px-6 py-3 rounded-full shadow-lg transition-all duration-200"
                >
                  Continue
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </motion.div>
          )}

          {/* STEP 2: WEBSITE */}
          {step === 2 && (
            <motion.div
              key="q2"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
            >
              <h3 className="font-serif text-2xl md:text-3xl font-light text-white mb-6 leading-tight">
                Do you have an active website for your business?
              </h3>
              
              <div className="space-y-3.5 my-4">
                {[
                  { value: "strong", label: "Yes, and it performs well", sub: "We capture high-quality leads regularly" },
                  { value: "poor", label: "Yes, but it converts poorly", sub: "We get traffic but almost no bookings or calls" },
                  { value: "none", label: "No, we do not have a website", sub: "We rely solely on social media or local directories" },
                ].map((opt) => (
                  <button
                    key={opt.value}
                    onClick={() => {
                      setHasWebsite(opt.value);
                      setTimeout(handleNext, 250);
                    }}
                    className={`w-full text-left p-4 rounded-xl border transition-all duration-200 flex flex-col justify-center ${
                      hasWebsite === opt.value
                        ? "border-blue-500 bg-blue-950/30 text-white"
                        : "border-white/5 bg-white/[0.02] text-neutral-300 hover:bg-white/5 hover:border-white/10"
                    }`}
                  >
                    <span className="font-sans text-sm font-semibold">{opt.label}</span>
                    <span className="font-sans text-xs text-neutral-400 mt-0.5">{opt.sub}</span>
                  </button>
                ))}
              </div>

              <div className="mt-8 flex justify-between">
                <button
                  onClick={handlePrev}
                  className="flex items-center gap-1 text-neutral-400 hover:text-white font-sans text-xs font-bold uppercase"
                >
                  <ChevronLeft className="h-4 w-4" />
                  Back
                </button>
              </div>
            </motion.div>
          )}

          {/* STEP 3: BOOKING SOFTWARE */}
          {step === 3 && (
            <motion.div
              key="q3"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
            >
              <h3 className="font-serif text-2xl md:text-3xl font-light text-white mb-6 leading-tight">
                What booking software or CRM does your team use?
              </h3>
              
              <div className="space-y-3.5 my-4">
                {[
                  { value: "premium", label: "ServiceTitan / Housecall Pro / Jobber", sub: "We use a dedicated local service industry platform" },
                  { value: "simple", label: "Simple scheduling calendar", sub: "Calendly, Google Calendar, or basic email schedulers" },
                  { value: "none", label: "None / Pen and Paper", sub: "We organize everything manually in physical books" },
                ].map((opt) => (
                  <button
                    key={opt.value}
                    onClick={() => {
                      setBookingSoftware(opt.value);
                      setTimeout(handleNext, 250);
                    }}
                    className={`w-full text-left p-4 rounded-xl border transition-all duration-200 flex flex-col justify-center ${
                      bookingSoftware === opt.value
                        ? "border-blue-500 bg-blue-950/30 text-white"
                        : "border-white/5 bg-white/[0.02] text-neutral-300 hover:bg-white/5 hover:border-white/10"
                    }`}
                  >
                    <span className="font-sans text-sm font-semibold">{opt.label}</span>
                    <span className="font-sans text-xs text-neutral-400 mt-0.5">{opt.sub}</span>
                  </button>
                ))}
              </div>

              <div className="mt-8 flex justify-between">
                <button
                  onClick={handlePrev}
                  className="flex items-center gap-1 text-neutral-400 hover:text-white font-sans text-xs font-bold uppercase"
                >
                  <ChevronLeft className="h-4 w-4" />
                  Back
                </button>
              </div>
            </motion.div>
          )}

          {/* STEP 4: AUTOMATION */}
          {step === 4 && (
            <motion.div
              key="q4"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
            >
              <h3 className="font-serif text-2xl md:text-3xl font-light text-white mb-6 leading-tight">
                Do you follow up with web inquiries automatically?
              </h3>
              
              <div className="space-y-3.5 my-4">
                {[
                  { value: "auto", label: "Yes, automated follow-up within 5 mins", sub: "We trigger SMS and email responses instantly" },
                  { value: "manual", label: "We follow up manually", sub: "We call or email leads back when we have downtime" },
                  { value: "none", label: "No, we don't automate follow-ups", sub: "Leads sometimes sit for hours or days before reply" },
                ].map((opt) => (
                  <button
                    key={opt.value}
                    onClick={() => {
                      setFollowUpSpeed(opt.value);
                      setTimeout(handleNext, 250);
                    }}
                    className={`w-full text-left p-4 rounded-xl border transition-all duration-200 flex flex-col justify-center ${
                      followUpSpeed === opt.value
                        ? "border-blue-500 bg-blue-950/30 text-white"
                        : "border-white/5 bg-white/[0.02] text-neutral-300 hover:bg-white/5 hover:border-white/10"
                    }`}
                  >
                    <span className="font-sans text-sm font-semibold">{opt.label}</span>
                    <span className="font-sans text-xs text-neutral-400 mt-0.5">{opt.sub}</span>
                  </button>
                ))}
              </div>

              <div className="mt-8 flex justify-between">
                <button
                  onClick={handlePrev}
                  className="flex items-center gap-1 text-neutral-400 hover:text-white font-sans text-xs font-bold uppercase"
                >
                  <ChevronLeft className="h-4 w-4" />
                  Back
                </button>
              </div>
            </motion.div>
          )}

          {/* STEP 5: VALUE & VOLUME */}
          {step === 5 && (
            <motion.div
              key="q5"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
              className="space-y-6"
            >
              <h3 className="font-serif text-2xl md:text-3xl font-light text-white mb-2 leading-tight">
                Provide your typical job sizes and volumes.
              </h3>
              
              <div>
                <label className="block text-[10px] font-bold text-neutral-400 uppercase tracking-widest mb-2.5">
                  Average Job Value
                </label>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  {[
                    { value: "low", label: "Under $250" },
                    { value: "mid", label: "$250 - $1,000" },
                    { value: "high", label: "$1k - $3k" },
                    { value: "premium", label: "$3k+" },
                  ].map((opt) => (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => setJobValue(opt.value)}
                      className={`p-3 text-xs font-semibold rounded-xl border text-center transition-all ${
                        jobValue === opt.value
                          ? "border-blue-500 bg-blue-950/30 text-white"
                          : "border-white/5 bg-white/[0.02] text-neutral-400 hover:border-white/10"
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-bold text-neutral-400 uppercase tracking-widest mb-2.5">
                  Monthly Web/Google Leads
                </label>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  {[
                    { value: "low", label: "Under 10" },
                    { value: "mid", label: "10 - 50" },
                    { value: "high", label: "50 - 150" },
                    { value: "premium", label: "150+" },
                  ].map((opt) => (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => setLeadVolume(opt.value)}
                      className={`p-3 text-xs font-semibold rounded-xl border text-center transition-all ${
                        leadVolume === opt.value
                          ? "border-blue-500 bg-blue-950/30 text-white"
                          : "border-white/5 bg-white/[0.02] text-neutral-400 hover:border-white/10"
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-8 flex justify-between">
                <button
                  onClick={handlePrev}
                  className="flex items-center gap-1 text-neutral-400 hover:text-white font-sans text-xs font-bold uppercase"
                >
                  <ChevronLeft className="h-4 w-4" />
                  Back
                </button>

                <button
                  onClick={handleNext}
                  disabled={!jobValue || !leadVolume}
                  className="flex items-center gap-1 bg-blue-600 hover:bg-blue-500 disabled:bg-neutral-800 text-white font-sans text-xs font-bold tracking-wider uppercase px-6 py-3 rounded-full shadow-lg transition-all duration-200"
                >
                  Continue
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </motion.div>
          )}

          {/* STEP 6: CONTACT INFORMATION */}
          {step === 6 && (
            <motion.div
              key="q6"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
            >
              <h3 className="font-serif text-2xl md:text-3xl font-light text-white mb-2 leading-tight">
                Where should we send your detailed Growth Report?
              </h3>
              <p className="font-sans text-xs text-neutral-400 mb-6">
                Enter your details to generate your dynamic operating score.
              </p>
              
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-bold text-neutral-400 uppercase tracking-widest mb-1.5">
                      Business Name
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Paramount Plumbing"
                      value={bizName}
                      onChange={(e) => setBizName(e.target.value)}
                      className="w-full rounded-xl border border-white/10 bg-neutral-950/60 px-4 py-3 text-sm text-white placeholder-neutral-600 focus:border-blue-500 focus:outline-none transition-colors"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-[10px] font-bold text-neutral-400 uppercase tracking-widest mb-1.5">
                      Your Name
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="John Doe"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      className="w-full rounded-xl border border-white/10 bg-neutral-950/60 px-4 py-3 text-sm text-white placeholder-neutral-600 focus:border-blue-500 focus:outline-none transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-bold text-neutral-400 uppercase tracking-widest mb-1.5">
                      Email Address
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="john@paramountplumbing.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full rounded-xl border border-white/10 bg-neutral-950/60 px-4 py-3 text-sm text-white placeholder-neutral-600 focus:border-blue-500 focus:outline-none transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-neutral-400 uppercase tracking-widest mb-1.5">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="(555) 000-0000"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full rounded-xl border border-white/10 bg-neutral-950/60 px-4 py-3 text-sm text-white placeholder-neutral-600 focus:border-blue-500 focus:outline-none transition-colors"
                    />
                  </div>
                </div>

                <div className="mt-8 flex justify-between items-center">
                  <button
                    type="button"
                    onClick={handlePrev}
                    className="flex items-center gap-1 text-neutral-400 hover:text-white font-sans text-xs font-bold uppercase"
                  >
                    <ChevronLeft className="h-4 w-4" />
                    Back
                  </button>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="flex items-center gap-2 bg-blue-600 hover:bg-blue-500 disabled:bg-neutral-800 text-white font-sans text-xs font-bold tracking-wider uppercase px-7 py-3.5 rounded-full shadow-lg transition-all duration-200"
                  >
                    {isSubmitting ? (
                      <>
                        <div className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                        Analyzing Flow...
                      </>
                    ) : (
                      <>
                        Get My Assessment
                        <ChevronRight className="h-4 w-4" />
                      </>
                    )}
                  </button>
                </div>
              </form>
            </motion.div>
          )}

          {/* STEP 7: SCORE BREAKDOWN */}
          {step === 7 && (
            <motion.div
              key="results"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              className="flex flex-col"
            >
              {/* Header */}
              <div className="flex items-center gap-2 mb-6">
                <Sparkles className="h-5 w-5 text-blue-500" />
                <span className="font-sans text-[10px] font-bold tracking-[0.25em] text-blue-500 uppercase">
                  Growth Assessment Complete
                </span>
              </div>

              {/* Dynamic Counting Opportunity */}
              <div className="bg-neutral-950/80 border border-white/[0.04] rounded-2xl p-6 mb-8 text-center">
                <span className="font-sans text-[9px] font-bold tracking-[0.2em] text-neutral-500 uppercase block mb-1">
                  Estimated Annual Revenue Opportunity
                </span>
                <span className="font-sans text-3xl md:text-5xl font-black text-emerald-400 glow-text-emerald">
                  ${animatedOpportunity.toLocaleString()}
                </span>
                <span className="block font-sans text-[10px] text-neutral-500 mt-1">
                  Leaked opportunity found in current operating system
                </span>
              </div>

              {/* Grid with gauges and score */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-8 mb-6 pb-6 border-b border-white/5">
                
                {/* Visual Gauges */}
                <div className="md:col-span-7 space-y-4">
                  <h4 className="font-sans text-[10px] font-bold tracking-[0.2em] text-neutral-400 uppercase mb-2">
                    System Health Indicators
                  </h4>
                  
                  <div className="flex flex-col">
                    <div className="flex justify-between text-[11px] font-sans text-neutral-400 mb-1">
                      <span>Trust Rating</span>
                      <span className="text-white font-bold">{audit.trustScore * 10}%</span>
                    </div>
                    {renderGaugeBlocks(audit.trustScore)}
                  </div>

                  <div className="flex flex-col">
                    <div className="flex justify-between text-[11px] font-sans text-neutral-400 mb-1">
                      <span>Website Conversion</span>
                      <span className="text-white font-bold">{audit.websiteScore * 10}%</span>
                    </div>
                    {renderGaugeBlocks(audit.websiteScore)}
                  </div>

                  <div className="flex flex-col">
                    <div className="flex justify-between text-[11px] font-sans text-neutral-400 mb-1">
                      <span>Automation Level</span>
                      <span className="text-white font-bold">{audit.automationScore * 10}%</span>
                    </div>
                    {renderGaugeBlocks(audit.automationScore)}
                  </div>

                  <div className="flex flex-col">
                    <div className="flex justify-between text-[11px] font-sans text-neutral-400 mb-1">
                      <span>Lead Capture Efficiency</span>
                      <span className="text-white font-bold">{audit.captureScore * 10}%</span>
                    </div>
                    {renderGaugeBlocks(audit.captureScore)}
                  </div>
                </div>

                {/* Main Score Gauge */}
                <div className="md:col-span-5 flex flex-col items-center justify-center border-l border-white/5 pl-0 md:pl-8">
                  <div className="relative flex h-32 w-32 items-center justify-center rounded-full border-2 border-white/5 bg-neutral-950 shadow-[inset_0_0_20px_rgba(255,255,255,0.02)]">
                    <svg className="absolute inset-0 w-full h-full -rotate-90">
                      <circle
                        cx="50%"
                        cy="50%"
                        r="45%"
                        fill="none"
                        stroke="#2563eb"
                        strokeWidth="3.5"
                        strokeDasharray="283"
                        strokeDashoffset={283 - (283 * audit.overallScore) / 100}
                      />
                    </svg>

                    <div className="text-center">
                      <span className="font-sans text-3xl font-extrabold text-white">
                        {audit.overallScore}
                      </span>
                      <span className="block font-sans text-[9px] font-bold text-neutral-500 uppercase tracking-widest mt-0.5">
                        Thy Score
                      </span>
                    </div>
                  </div>
                  <span className="text-neutral-400 font-sans text-xs mt-3 text-center">
                    Operating Efficiency
                  </span>
                </div>
              </div>

              {/* Action buttons */}
              <div className="flex flex-col md:flex-row gap-4 items-center justify-between mt-4">
                <div className="flex items-center gap-2 text-[10px] font-sans text-emerald-400">
                  <CheckCircle2 className="h-4 w-4" />
                  Detailed operating report sent to {email}
                </div>

                <button
                  onClick={handleReset}
                  className="w-full md:w-auto bg-blue-600 hover:bg-blue-500 text-white font-sans text-xs font-bold tracking-wider uppercase px-8 py-3.5 rounded-full shadow-lg transition-all duration-200"
                >
                  Close Assessment
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
