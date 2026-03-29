"use client";

import Link from "next/link";
import Reveal from "@/components/Reveal";

export default function HeroSection() {
  return (
    <section
      className="section-spacious section-bg-deep frost-grain relative min-h-screen flex items-center justify-center overflow-hidden pt-20"
      style={{
        background:
          "radial-gradient(ellipse at 50% 40%, color-mix(in oklch, var(--clr-primary) 15%, transparent) 0%, var(--clr-surface-1) 70%)",
      }}
    >
      {/* Floating translucent circles — desktop only */}
      <div className="hidden lg:block absolute inset-0 pointer-events-none" aria-hidden="true">
        <div
          className="absolute rounded-full"
          style={{
            width: "360px",
            height: "360px",
            top: "10%",
            left: "8%",
            background: "color-mix(in oklch, var(--clr-primary) 7%, transparent)",
            animation: "floatA 24s ease-in-out infinite",
          }}
        />
        <div
          className="absolute rounded-full"
          style={{
            width: "220px",
            height: "220px",
            top: "60%",
            right: "10%",
            background: "color-mix(in oklch, var(--clr-accent) 6%, transparent)",
            animation: "floatB 28s ease-in-out infinite",
          }}
        />
        <div
          className="absolute rounded-full"
          style={{
            width: "480px",
            height: "480px",
            bottom: "-8%",
            left: "35%",
            background: "color-mix(in oklch, var(--clr-primary) 6%, transparent)",
            animation: "floatC 32s ease-in-out infinite",
          }}
        />
        <div
          className="absolute rounded-full"
          style={{
            width: "140px",
            height: "140px",
            top: "25%",
            right: "25%",
            background: "color-mix(in oklch, var(--clr-accent) 8%, transparent)",
            animation: "floatD 22s ease-in-out infinite",
          }}
        />
        <div
          className="absolute rounded-full"
          style={{
            width: "260px",
            height: "260px",
            top: "5%",
            right: "5%",
            background: "color-mix(in oklch, var(--clr-primary) 6%, transparent)",
            animation: "floatA 30s ease-in-out infinite reverse",
          }}
        />
      </div>

      {/* Keyframes for floating circles */}
      <style>{`
        @keyframes floatA {
          0%, 100% { transform: translate(0, 0) scale(1); }
          25% { transform: translate(30px, -20px) scale(1.04); }
          50% { transform: translate(-15px, 25px) scale(0.97); }
          75% { transform: translate(20px, 10px) scale(1.02); }
        }
        @keyframes floatB {
          0%, 100% { transform: translate(0, 0) scale(1); }
          33% { transform: translate(-25px, 15px) scale(1.05); }
          66% { transform: translate(20px, -30px) scale(0.96); }
        }
        @keyframes floatC {
          0%, 100% { transform: translate(0, 0); }
          50% { transform: translate(40px, -20px); }
        }
        @keyframes floatD {
          0%, 100% { transform: translate(0, 0) scale(1); }
          50% { transform: translate(-20px, 30px) scale(1.06); }
        }
      `}</style>

      {/* Glass panel content */}
      <div className="relative z-10 w-full max-w-3xl mx-auto px-4 sm:px-6">
        <Reveal animation="scale-up">
          <div className="glass-panel text-center px-6 py-12 sm:px-10 md:px-16 md:py-16">
            <span className="badge-label mb-6 inline-block">
              Peterborough&apos;s Exterior Cleaning Experts
            </span>

            <h1 className="type-hero text-base-content mt-4 mb-6">
              Pristine Results. Every Surface. Every&nbsp;Time.
            </h1>

            <p className="type-hero-sub text-secondary max-w-xl mx-auto mb-10">
              Professional pressure washing and soft washing for homes and
              businesses across the Kawarthas.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/contact" className="btn-profile btn-lens-flare">
                Get Your Free Quote
              </Link>
              <Link href="/services" className="btn-profile-ghost">
                See Our Services
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
