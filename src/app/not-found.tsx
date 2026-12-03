import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import ArchitecturalLineworkBackground from "@/components/ArchitecturalLineworkBackground";
import { ArrowLeft, Compass, Wrench, Building2, PhoneCall, Briefcase } from "lucide-react";

export default function NotFound() {
  return (
    <div className="relative min-h-screen flex flex-col bg-gradient-to-b from-ina-tint-15 to-ina-tint-8 text-ina-ink overflow-hidden">
      <SiteHeader />
      <div className="absolute inset-0 blueprint-dots opacity-35 pointer-events-none" />
      <ArchitecturalLineworkBackground theme="light" opacity={0.22} mask="fade-edges" />

      <main className="relative z-10 flex-1 flex items-center justify-center px-4 sm:px-6 lg:px-8 pt-28 pb-16">
        <div className="max-w-2xl w-full bg-white rounded-3xl border border-ina-line shadow-xl p-8 sm:p-12 text-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-ina-blue/10 border border-ina-blue/20 text-ina-blue text-xs font-semibold tracking-wide mb-4">
            <Compass className="w-3.5 h-3.5" />
            <span>404 — Page Not Found</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-bold text-ina-navy tracking-tight mb-3">
            We Couldn&apos;t Find That Page
          </h1>
          <p className="text-sm sm:text-base text-ina-grey leading-relaxed max-w-lg mx-auto mb-8">
            The page you are looking for may have moved or no longer exists. Explore our integrated facility management services or return to the homepage.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 mb-8">
            <Link
              href="/"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-ina-blue-deep hover:bg-ina-navy text-white text-sm font-semibold shadow-md transition-all"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Home</span>
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-ina-tint-8 hover:bg-ina-tint-15 border border-ina-line text-ina-navy text-sm font-semibold transition-all"
            >
              <PhoneCall className="w-4 h-4 text-ina-blue" />
              <span>Contact Us</span>
            </Link>
          </div>

          <div className="border-t border-ina-line pt-6">
            <p className="text-xs font-semibold text-ina-grey uppercase tracking-wider mb-4">
              Explore Ina TechFM Services
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-left">
              <Link
                href="/services/hard-fm"
                className="p-3 rounded-xl bg-ina-tint-4 hover:bg-ina-tint-8 border border-ina-line transition-colors flex items-center gap-2.5 text-xs font-semibold text-ina-navy"
              >
                <Wrench className="w-4 h-4 text-ina-blue shrink-0" />
                <span>Hard FM Services</span>
              </Link>
              <Link
                href="/services/technical-services"
                className="p-3 rounded-xl bg-ina-tint-4 hover:bg-ina-tint-8 border border-ina-line transition-colors flex items-center gap-2.5 text-xs font-semibold text-ina-navy"
              >
                <Building2 className="w-4 h-4 text-ina-blue shrink-0" />
                <span>Technical Services</span>
              </Link>
              <Link
                href="/careers"
                className="p-3 rounded-xl bg-ina-tint-4 hover:bg-ina-tint-8 border border-ina-line transition-colors flex items-center gap-2.5 text-xs font-semibold text-ina-navy"
              >
                <Briefcase className="w-4 h-4 text-ina-blue shrink-0" />
                <span>Careers</span>
              </Link>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
