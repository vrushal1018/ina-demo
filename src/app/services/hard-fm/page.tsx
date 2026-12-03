'use client';

import React from 'react';
import { Droplet, Hammer, Zap, Flame, Shield, CheckCircle2 } from 'lucide-react';
import SiteHeader from '@/components/SiteHeader';
import AnimateIn from '@/components/AnimateIn';
import ComprehensiveBuildingSolutions from '@/components/ComprehensiveBuildingSolutions';
import InteractiveServiceCards from '@/components/InteractiveServiceCards';

const hardFmServices = [
  {
    title: "Plumbing & Sanitation",
    icon: Droplet,
    description: "Water is the most precious commodity on the earth. Our Water & Waste Water SME Services contribute in conserving the most important element of life. Our core team manages and maintains the versatile water requirements like STP, ETP, WTP’s, Pharma based RO Water and overall plumbing and sanitation requirement’s. We also provide the Advisory for the Water Conservation Programmes like Rain harvesting, Systems Modifications etc."
  },
  {
    title: "Civil & Building Fabric Maintenance",
    icon: Hammer,
    description: "Our Civil & Building Fabric Services basket offer a comprehensive solution for the civil as well as Building Fabric requirement, which is considered as one of the most complex maintainable things in the facility. Be it a hospitality, corporate or elite shopping arena, the guest experience starts with the first look-n-feel and décor of the property. Our expertise service solutions are customized to suit the client needs in terms of common area maintenance, Guest Room PPM Services. Our expert Ken Fixit team deliver end-to end services to the utmost satisfaction of the client."
  },
  {
    title: "Electro-Mechanical",
    icon: Zap,
    description: "For undisrupted services in any establishment, Electrical & Mechanical Installations are the most vital utilities and are at the nuclear, for creating a safe working environment. Our 24×7 operations coupled with robust Predictive Maintenance Regime for the Electrical HT & LT Infrastructure comprising of HT/LT Transformers, LT Distributions & Associated Panels, Diesel Generators, UPS & Invertors become the pulse of facility installations. Our innovation-based approach with a blend of implement technology enabled solutions."
  },
  {
    title: "Fire Alarm & Fighting Systems",
    icon: Flame,
    description: "Our Subject Matter Expertise FLS team offers the Comprehensive as well as non-comprehensive AMC’s, Repairs & Restoration with the industry-proven best practices to maintain the critical FAPA Systems in ready manner 24x7. Our fire experts not only ensure that the fire equipment is always in excellent condition, but also offer advisory for overall fire safe environment. Our Wireless Automation implementation ensures even the minutest detection of any and entire fire-fighting equipment are governed under strict regime of the preventive maintenance."
  }
];

import { useVideoFocus } from '@/hooks/useVideoFocus';

export default function HardFMPage() {
  const videoRef = useVideoFocus();
  const [isVideoPlaying, setIsVideoPlaying] = React.useState(false);

  return (
    <>
      <SiteHeader />

      <div className="min-h-screen overflow-hidden bg-gradient-to-b from-ina-tint-15 to-ina-tint-8 font-sans">
        {/* =========================================================
            HERO SECTION WITH BACKGROUND VIDEO
        ========================================================== */}
        <section className="relative min-h-[80vh] min-h-[80dvh] sm:min-h-[520px] lg:min-h-[580px] flex items-center pt-24 sm:pt-28 lg:pt-32 pb-14 sm:pb-16 overflow-hidden bg-ina-night">
          {/* Background Video with continuous loop and responsive preview */}
          <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
            {/* Responsive Preview Poster (Tailored for mobile vs desktop with zero awkward zoom) */}
            <picture
              className={`absolute inset-0 w-full h-full transition-opacity duration-700 ${isVideoPlaying ? "opacity-0 pointer-events-none" : "opacity-100"
                }`}
            >
              <source media="(max-width: 768px)" srcSet="/hardfm-mobile-preview.webp" />
              <source media="(min-width: 769px)" srcSet="/hardfmmain.jpeg" />
              <img src="/hardfmmain.jpeg" alt="Hard Facility Management Services by Ina TechFM" className="w-full h-full object-cover object-center" />
            </picture>
            <video
              ref={videoRef}
              src="/service2.mp4"
              autoPlay
              loop
              muted
              playsInline
              preload="auto"
              disablePictureInPicture
              disableRemotePlayback
              onPlaying={() => setIsVideoPlaying(true)}
              className="absolute inset-0 w-full h-full object-cover object-center scale-100 sm:scale-105"
            >
              <source src="/service2.mp4" type="video/mp4" />
            </video>
            {/* Cinematic Gradient Overlay: darker on left for crisp readability, subtly transparent on right to showcase video */}
            <div className="absolute inset-0 bg-gradient-to-r from-ina-night/95 via-ina-night/80 to-ina-night/45" />
            <div className="absolute inset-0 bg-gradient-to-b from-ina-night/70 via-transparent to-ina-night/90" />
          </div>

          <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 w-full">
            <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-12">
              {/* LEFT CONTENT */}
              <div className="relative z-30">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-ina-blue/20 border border-ina-blue/40 text-ina-sky text-xs font-semibold tracking-wide mb-4 shadow-sm backdrop-blur-sm">
                  <Shield className="w-3.5 h-3.5" />
                  <span>Engineering operations & maintenance</span>
                </div>

                <h1 className="max-w-2xl text-4xl sm:text-5xl lg:text-6xl font-normal leading-[1.05] tracking-normal text-white">
                  Hard Facility <br />
                  <span className="text-ina-blue">Management</span> Services
                </h1>
                <div className="w-20 h-1 bg-ina-blue mt-4 mb-6 rounded-full" />

                <p className="max-w-xl text-base sm:text-lg leading-relaxed text-ina-line">
                  Specialized hard facility management services and technical engineering solutions engineered for maximum asset uptime, reliability, and regulatory compliance.
                </p>
              </div>

              {/* TEMPORARILY REMOVED: HERO IMAGE CARDS */}
              {/*
              <div className="relative flex w-full items-center justify-center h-[380px] sm:h-[460px] lg:h-[520px]">
                Decorative architectural grid lines
                <div className="absolute left-[8%] top-[-40px] h-[580px] w-px bg-ina-line/80 hidden sm:block" />
                <div className="absolute right-[8%] top-[-40px] h-[580px] w-px bg-ina-line/80 hidden sm:block" />

                <div className="relative z-10 w-full h-full flex items-center justify-center">
                  Panel 1: Left
                  <div className="absolute left-[2%] sm:left-[5%] z-0 h-[68%] w-[42%] overflow-hidden rounded-2xl shadow-xl border-2 border-white group">
                    <img
                      src="/hardfm2.jpg"
                      alt="Hard FM 2"
                      className="h-full w-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>

                  Panel 3: Right
                  <div className="absolute right-[2%] sm:right-[5%] z-0 h-[68%] w-[42%] overflow-hidden rounded-2xl shadow-xl border-2 border-white group">
                    <img
                      src="/hardfm3.avif"
                      alt="Hard FM 3"
                      className="h-full w-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>

                  Panel 2: Center (Front)
                  <div className="relative z-10 h-[88%] w-[48%] overflow-hidden rounded-2xl shadow-2xl ring-4 ring-white border border-ina-line/60 group">
                    <img
                      src="/hardfmmain.jpeg"
                      alt="Main Hard FM"
                      className="h-full w-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute bottom-3 left-3 right-3 p-2.5 rounded-lg bg-ina-navy/90 backdrop-blur-md text-white text-xs font-semibold flex items-center justify-between">
                      <span>24/7 Operations</span>
                      <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                    </div>
                  </div>
                </div>
              </div>
              */}
            </div>
          </div>
        </section>

        {/* =========================================================
            OVERVIEW SECTION
        ========================================================== */}
        <AnimateIn delay={0.1} minHeight="400px">
          <section className="bg-transparent py-8 lg:py-12">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              <div className="relative overflow-hidden rounded-3xl bg-white/80 backdrop-blur-md p-6 sm:p-8 lg:p-10 border border-ina-line shadow-xl">
                {/* Blueprint grid accent */}
                <div className="absolute inset-0 blueprint-grid opacity-30 pointer-events-none" />

                <div className="relative z-10 grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
                  {/* OVERVIEW IMAGE */}
                  <div className="lg:col-span-5 relative flex h-[280px] sm:h-[320px] lg:h-[360px] items-center justify-center">
                    <div className="relative z-10 h-full w-full overflow-hidden rounded-2xl shadow-xl bg-white border border-ina-line/80 p-4 flex items-center justify-center">
                      <img
                        src="/Hard%20FM.svg"
                        alt="Hard FM Overview"
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-contain object-center"
                      />
                    </div>
                  </div>

                  {/* OVERVIEW CONTENT */}
                  <div className="lg:col-span-7">
                    <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-ina-blue/10 px-3.5 py-1 text-xs font-semibold tracking-wide text-ina-blue">
                      Overview
                    </div>

                    <h2 className="text-3xl sm:text-4xl font-normal tracking-normal text-ina-navy">
                      What Is Hard FM?
                    </h2>
                    <div className="w-16 h-1 bg-ina-blue mt-3 mb-6 rounded-full" />

                    <div className="space-y-4 text-sm sm:text-base leading-relaxed text-ina-grey">
                      <p>
                        Hard Facilities Management (Hard FM) focuses on maintaining the essential engineering systems and infrastructure that keep buildings safe, efficient, reliable, and fully operational.
                      </p>
                      <p>
                        At Ina TechFM, we combine advanced technology, predictive maintenance strategies, and engineering expertise to optimize asset performance, extend equipment lifespan, minimize operational downtime, and ensure uninterrupted business operations.
                      </p>
                    </div>

                    <div className="mt-6 space-y-3.5">
                      <div className="flex items-start gap-3">
                        <CheckCircle2 className="w-5 h-5 text-ina-blue shrink-0 mt-0.5" />
                        <p className="text-sm sm:text-base text-ina-ink leading-relaxed">
                          <strong className="text-ina-navy font-semibold">Preventive &amp; Predictive Maintenance</strong> – Proactive maintenance strategies to identify potential issues and prevent unexpected equipment failures.
                        </p>
                      </div>
                      <div className="flex items-start gap-3">
                        <CheckCircle2 className="w-5 h-5 text-ina-blue shrink-0 mt-0.5" />
                        <p className="text-sm sm:text-base text-ina-ink leading-relaxed">
                          <strong className="text-ina-navy font-semibold">Electrical &amp; HVAC Maintenance</strong> – Reliable maintenance of electrical infrastructure, heating, ventilation, and air conditioning systems.
                        </p>
                      </div>
                      <div className="flex items-start gap-3">
                        <CheckCircle2 className="w-5 h-5 text-ina-blue shrink-0 mt-0.5" />
                        <p className="text-sm sm:text-base text-ina-ink leading-relaxed">
                          <strong className="text-ina-navy font-semibold">Engineering Asset Management</strong> – Efficient monitoring, maintenance, and lifecycle management of critical engineering assets.
                        </p>
                      </div>
                      <div className="flex items-start gap-3">
                        <CheckCircle2 className="w-5 h-5 text-ina-blue shrink-0 mt-0.5" />
                        <p className="text-sm sm:text-base text-ina-ink leading-relaxed">
                          <strong className="text-ina-navy font-semibold">MEP Testing &amp; Commissioning</strong> – Systematic testing, inspection, and commissioning of mechanical, electrical, and plumbing systems to ensure optimal performance.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </AnimateIn>

        <AnimateIn delay={0.1} minHeight="500px">
          <ComprehensiveBuildingSolutions />
        </AnimateIn>

        <AnimateIn delay={0.1} minHeight="500px">
          <InteractiveServiceCards services={hardFmServices} />
        </AnimateIn>
      </div>
    </>
  );
}