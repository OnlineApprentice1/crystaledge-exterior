"use client";

import Image from "next/image";
import Reveal from "@/components/Reveal";

const steps = [
  {
    number: "01",
    title: "Inspect",
    description:
      "We walk your property first. Every surface gets assessed so we know exactly what cleaning method and pressure level to use.",
    image:
      "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800&h=600&fit=crop&q=80",
    alt: "Property inspection before pressure washing",
  },
  {
    number: "02",
    title: "Protect",
    description:
      "Landscaping, windows, and delicate surfaces get covered before we start. We treat your property like our own.",
    image:
      "https://images.unsplash.com/photo-1572981779307-38b8cabb2407?w=800&h=600&fit=crop&q=80",
    alt: "Protective covering applied to landscaping",
  },
  {
    number: "03",
    title: "Clean",
    description:
      "Using the right combination of pressure and soft wash techniques, we work through every surface methodically. No shortcuts.",
    image:
      "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800&h=600&fit=crop&q=80",
    alt: "Exterior surface being professionally cleaned",
  },
  {
    number: "04",
    title: "Reveal",
    description:
      "Step back and see the difference. Pristine concrete, bright siding, restored wood. That\u2019s the CrystalEdge standard.",
    image:
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&h=600&fit=crop&q=80",
    alt: "Clean property exterior after pressure washing",
  },
] as const;

// Sinusoidal stagger pattern
const staggerDelays = [0, 0.15, 0.1, 0.2];

export default function ProcessSection() {
  return (
    <section className="section-standard section-bg-gradient relative">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Heading — left-aligned */}
        <Reveal animation="fade-up">
          <div className="mb-14">
            <span className="badge-label mb-4 inline-block">
              How It Works
            </span>
            <h2 className="type-section text-base-content">
              Four Steps to a Cleaner Property
            </h2>
          </div>
        </Reveal>

        {/* Zigzag steps */}
        <div className="space-y-16 md:space-y-20">
          {steps.map((step, i) => {
            const isEven = i % 2 === 1;

            return (
              <Reveal
                key={step.number}
                animation="fade-up"
                delay={staggerDelays[i]}
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                  {/* Image */}
                  <div
                    className={`relative aspect-video rounded-lg overflow-hidden ${
                      isEven ? "md:order-last" : ""
                    }`}
                  >
                    <Image
                      src={step.image}
                      alt={step.alt}
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, 50vw"
                    />
                  </div>

                  {/* Text */}
                  <div
                    className={isEven ? "md:order-first" : ""}
                  >
                    <span className="badge-label mb-4 inline-block">
                      {step.number}
                    </span>
                    <h3 className="type-card text-base-content mb-4">
                      {step.title}
                    </h3>
                    <p className="type-body text-base-content/60 max-w-md">
                      {step.description}
                    </p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>

      <div className="mist-fade-bottom" />
    </section>
  );
}
