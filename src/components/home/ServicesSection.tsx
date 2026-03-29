"use client";

import Link from "next/link";
import { Droplets, SprayCan, Fence, Home, Building } from "lucide-react";
import Reveal from "@/components/Reveal";

const services = [
  {
    icon: Droplets,
    name: "Pressure Washing",
    description:
      "Concrete, pavers, and stone brought back to life. Our commercial-grade equipment removes years of grime without damaging surfaces.",
    href: "/services#pressure-washing",
  },
  {
    icon: SprayCan,
    name: "Soft Washing",
    description:
      "Gentle but effective cleaning for vinyl siding, stucco, and painted surfaces. No pressure damage, just results.",
    href: "/services#soft-washing",
  },
  {
    icon: Fence,
    name: "Deck & Fence Restoration",
    description:
      "Strip away grey weathering and restore natural wood tones. Cleaning, brightening, and sealing prep \u2014 all in one visit.",
    href: "/services#deck-fence",
  },
  {
    icon: Home,
    name: "Roof Cleaning",
    description:
      "Safe moss, algae, and lichen removal that protects your shingles. One of few certified roof cleaners in the Kawarthas.",
    href: "/services#roof-cleaning",
  },
  {
    icon: Building,
    name: "Commercial Cleaning",
    description:
      "Storefronts, parking lots, fleet vehicles. Scheduled maintenance or one-time deep cleans for businesses.",
    href: "/services#commercial",
  },
] as const;

export default function ServicesSection() {
  return (
    <section className="section-standard section-bg-gradient relative">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Heading — centred */}
        <Reveal animation="fade-up">
          <div className="text-center mb-14">
            <span className="badge-label mb-4 inline-block">
              Our Services
            </span>
            <h2 className="type-section text-base-content">
              Every Surface. Every Season.
            </h2>
          </div>
        </Reveal>

        {/* Offset grid: 3 top, 2 bottom centred */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, i) => {
            const Icon = service.icon;
            const isOdd = i % 2 === 0; // 0-indexed: items 0,2,4 slide left; 1,3 slide right
            const animation = isOdd ? "slide-left" : "slide-right";
            const delay = i * 0.1;

            return (
              <Reveal
                key={service.name}
                animation={animation}
                delay={delay}
                className={
                  // Bottom row: 2 cards centred on large screens
                  i >= 3
                    ? i === 3
                      ? "lg:col-start-1 lg:col-end-2 lg:justify-self-end lg:translate-x-[50%]"
                      : "lg:col-start-2 lg:col-end-3 lg:justify-self-start lg:translate-x-[50%]"
                    : ""
                }
              >
                <div className="card-prismatic p-6 sm:p-8 h-full flex flex-col">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-5">
                    <Icon className="w-6 h-6 text-primary" />
                  </div>

                  <h3 className="type-card text-base-content mb-3">
                    {service.name}
                  </h3>

                  <p className="type-body text-base-content/60 mb-5 line-clamp-2 flex-1">
                    {service.description}
                  </p>

                  <Link
                    href={service.href}
                    className="type-small text-accent hover:text-primary transition-colors"
                  >
                    Learn More &rarr;
                  </Link>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
