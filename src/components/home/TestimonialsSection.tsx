"use client";

import { Star } from "lucide-react";
import Reveal from "@/components/Reveal";

const testimonials = [
  {
    quote:
      "Our driveway looked brand new after CrystalEdge finished. The soft wash on our siding was incredible \u2014 no damage, just clean. We\u2019ve already booked them for next spring.",
    name: "Karen & Doug M.",
    location: "Peterborough",
  },
  {
    quote:
      "Booked them for our cottage deck before opening weekend. They showed up on time and the results were night and day.",
    name: "James T.",
    location: "Kawartha Lakes",
  },
  {
    quote:
      "We manage twelve rental properties downtown. CrystalEdge handles the spring exterior clean on all of them. Consistent, reliable, always thorough.",
    name: "Priya S.",
    location: "Property Manager",
  },
] as const;

function Stars() {
  return (
    <div className="flex gap-1 mb-4">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} className="w-4 h-4 fill-accent text-accent" />
      ))}
    </div>
  );
}

export default function TestimonialsSection() {
  return (
    <section className="section-standard section-bg-texture relative">
      <div className="mist-fade-top" />

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Heading — left-aligned */}
        <Reveal animation="fade-up">
          <div className="mb-12">
            <span className="badge-label mb-4 inline-block">
              What Clients Say
            </span>
            <h2 className="type-section text-base-content">
              Real Results From Real Properties
            </h2>
          </div>
        </Reveal>

        {/* Featured testimonial — full width */}
        <Reveal animation="rotate-in" delay={0}>
          <div className="card-featured p-8 sm:p-10 mb-6">
            <Stars />
            <blockquote className="type-body-lg text-base-content mb-6">
              &ldquo;{testimonials[0].quote}&rdquo;
            </blockquote>
            <div>
              <span className="type-small font-bold text-base-content">
                {testimonials[0].name}
              </span>
              <span className="type-small text-base-content/60 ml-2">
                {testimonials[0].location}
              </span>
            </div>
          </div>
        </Reveal>

        {/* Two standard testimonials side by side */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {testimonials.slice(1).map((t, i) => (
            <Reveal key={t.name} animation="rotate-in" delay={0.12 * (i + 1)}>
              <div className="card-standard p-6 sm:p-8 h-full">
                <Stars />
                <blockquote className="type-body text-base-content mb-6">
                  &ldquo;{t.quote}&rdquo;
                </blockquote>
                <div>
                  <span className="type-small font-bold text-base-content">
                    {t.name}
                  </span>
                  <span className="type-small text-base-content/60 ml-2">
                    {t.location}
                  </span>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
