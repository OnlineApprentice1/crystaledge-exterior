"use client";

import { useState } from "react";
import {
  Droplets,
  SprayCan,
  Fence,
  Home,
  Building,
  ChevronDown,
} from "lucide-react";
import Reveal from "@/components/Reveal";
import StaggerGroup from "@/components/StaggerGroup";
import { siteConfig } from "@/config/site";

/* ============================================
   SERVICE DATA
   ============================================ */

interface ServiceItem {
  icon: React.ElementType;
  title: string;
  description: string;
  price: string;
}

const residentialServices: ServiceItem[] = [
  {
    icon: Droplets,
    title: "Pressure Washing",
    description:
      "Driveways, sidewalks, patios, pool decks, and parking areas. Our commercial-grade equipment delivers 3,000+ PSI to break through oil stains, tire marks, and years of built-up grime. We adjust pressure for each surface type — concrete gets the full treatment, while interlocking pavers get a gentler approach. Most residential driveways take 2–3 hours. Results are immediately visible.",
    price: "$150 – $300",
  },
  {
    icon: SprayCan,
    title: "Soft Washing",
    description:
      "Vinyl siding, stucco, painted wood, and delicate surfaces. Soft washing uses low pressure (under 500 PSI) combined with eco-friendly cleaning agents that break down mould, mildew, and organic growth at the root. No surface damage, no paint peeling. Safe for gardens and landscaping. Your home\u2019s exterior will look freshly painted without the cost.",
    price: "$200 – $450",
  },
  {
    icon: Fence,
    title: "Deck & Fence Restoration",
    description:
      "We strip grey, weathered wood back to its natural colour using a multi-step process: cleaning, brightening, and prep for sealant. Works on cedar, pressure-treated lumber, and composite decking. Most decks are ready for staining or sealing within 48 hours of our visit. We also restore fences, pergolas, and gazebos.",
    price: "$250 – $600",
  },
];

const commercialServices: ServiceItem[] = [
  {
    icon: Home,
    title: "Roof Cleaning",
    description:
      "Moss, algae, and black streaks removed without high pressure. We\u2019re certified for soft-wash roof cleaning — the only method recommended by shingle manufacturers. Extends roof life by 5–10 years. We handle asphalt shingles, metal roofing, and cedar shakes. Gutters are cleaned as part of every roof job.",
    price: "$350 – $800",
  },
  {
    icon: Building,
    title: "Commercial Cleaning",
    description:
      "Storefronts, building exteriors, parking lots, drive-throughs, dumpster pads, and fleet vehicles. We offer scheduled maintenance contracts or one-time deep cleans. Night and weekend availability to avoid disrupting your business. Serving retail, restaurants, offices, and industrial properties across Peterborough.",
    price: "Custom quote",
  },
];

/* ============================================
   FAQ DATA
   ============================================ */

interface FAQItem {
  question: string;
  answer: string;
}

const faqs: FAQItem[] = [
  {
    question: "How much does pressure washing cost?",
    answer:
      "Pricing depends on the surface area and condition. Most residential driveways run $150–$300. We provide free on-site estimates before any work begins.",
  },
  {
    question: "Is soft washing safe for my siding?",
    answer:
      "Absolutely. Soft washing uses low pressure (under 500 PSI) with biodegradable detergents. It\u2019s gentler than a garden hose and endorsed by siding manufacturers.",
  },
  {
    question: "How often should I have my house washed?",
    answer:
      "Most homes benefit from an annual wash, ideally in spring after the winter grime settles. Homes near trees or water may need it twice a year.",
  },
  {
    question: "Will pressure washing damage my driveway?",
    answer:
      "When done correctly, no. We match the pressure and nozzle to each surface. Concrete can handle high pressure; pavers and stamped concrete get a more careful approach.",
  },
  {
    question: "Do you clean in winter?",
    answer:
      "Our season typically runs from April through November. Winter cleaning is possible in some conditions but isn\u2019t recommended for most exterior surfaces.",
  },
  {
    question: "How long does the cleaning take?",
    answer:
      "A typical house wash takes 2–4 hours. Driveways are 1–3 hours. We\u2019ll give you a time estimate during the free quote.",
  },
  {
    question: "Are your cleaning products safe for pets and gardens?",
    answer:
      "Yes. We use eco-friendly, biodegradable detergents that are safe for pets, plants, and lawns once dry (typically 30 minutes).",
  },
  {
    question: "Do I need to be home during the cleaning?",
    answer:
      "Not necessarily. As long as we have access to water and the work areas, we can complete the job while you\u2019re away. We\u2019ll send before-and-after photos.",
  },
];

/* ============================================
   SERVICE CARD COMPONENT
   ============================================ */

function ServiceCard({ service, index }: { service: ServiceItem; index: number }) {
  const Icon = service.icon;
  return (
    <Reveal
      animation={index % 2 === 0 ? "fade-up" : "slide-right"}
      delay={index * 0.1}
    >
      <div className="card-prismatic flex flex-col gap-4 h-full">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 flex items-center justify-center rounded-sm bg-primary/10">
            <Icon className="w-5 h-5 text-primary" strokeWidth={1.5} />
          </div>
          <h3 className="type-card text-base-content">{service.title}</h3>
        </div>
        <p className="type-body text-base-content/70 flex-1">
          {service.description}
        </p>
        <p className="type-small text-accent mt-auto">
          Starting from{" "}
          <span className="font-semibold">{service.price}</span>
        </p>
      </div>
    </Reveal>
  );
}

/* ============================================
   FAQ ACCORDION COMPONENT
   ============================================ */

function FAQAccordion({ faqs }: { faqs: FAQItem[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <div className="space-y-0">
      {faqs.map((faq, i) => {
        const isOpen = openIndex === i;
        return (
          <Reveal key={i} animation="fade-up" delay={i * 0.05}>
            <div className="card-compact">
              <button
                type="button"
                onClick={() => setOpenIndex(isOpen ? null : i)}
                className="w-full flex items-center justify-between gap-4 py-4 text-left cursor-pointer"
                aria-expanded={isOpen}
              >
                <span className="type-body font-medium text-base-content">
                  {faq.question}
                </span>
                <ChevronDown
                  className={`w-5 h-5 text-primary shrink-0 transition-transform duration-300 ${
                    isOpen ? "rotate-180" : ""
                  }`}
                  strokeWidth={1.5}
                />
              </button>
              <div
                className={`grid transition-[grid-template-rows] duration-300 ${
                  isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                }`}
              >
                <div className="overflow-hidden">
                  <p className="type-body text-base-content/70 pb-4">
                    {faq.answer}
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        );
      })}
    </div>
  );
}

/* ============================================
   MAIN SERVICES CONTENT
   ============================================ */

type Tab = "residential" | "commercial";

export default function ServicesContent() {
  const [activeTab, setActiveTab] = useState<Tab>("residential");

  const services =
    activeTab === "residential" ? residentialServices : commercialServices;

  return (
    <>
      {/* ============================================
          HERO — compact header
          ============================================ */}
      <section className="section-compact section-bg-deep pt-24 relative z-10">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <Reveal animation="blur-sharpen">
            <span className="badge-label mb-4 block">What We Do</span>
          </Reveal>
          <Reveal animation="fade-up" delay={0.1}>
            <h1 className="type-section text-base-content">Our Services</h1>
          </Reveal>
          <Reveal animation="fade-up" delay={0.2}>
            <p className="type-body-lg text-base-content/60 mt-3 max-w-2xl">
              Professional exterior cleaning for homes and businesses across{" "}
              {siteConfig.location.serviceArea}. Every surface cleaned with the
              right method, the right pressure, and the right products.
            </p>
          </Reveal>
        </div>
      </section>

      {/* ============================================
          TAB BAR + SERVICE CARDS
          ============================================ */}
      <section className="section-standard section-bg-gradient relative z-10">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          {/* Tab bar */}
          <Reveal animation="slide-left">
            <div className="flex gap-0 border-b border-base-content/10 mb-10">
              <button
                type="button"
                onClick={() => setActiveTab("residential")}
                className={`px-6 py-3 type-small font-semibold uppercase tracking-wider cursor-pointer transition-colors duration-200 ${
                  activeTab === "residential"
                    ? "border-b-2 border-primary text-primary"
                    : "text-base-content/40 hover:text-base-content/70"
                }`}
              >
                Residential
              </button>
              <button
                type="button"
                onClick={() => setActiveTab("commercial")}
                className={`px-6 py-3 type-small font-semibold uppercase tracking-wider cursor-pointer transition-colors duration-200 ${
                  activeTab === "commercial"
                    ? "border-b-2 border-primary text-primary"
                    : "text-base-content/40 hover:text-base-content/70"
                }`}
              >
                Commercial
              </button>
            </div>
          </Reveal>

          {/* Service cards grid */}
          <div
            className={`grid gap-6 ${
              activeTab === "residential"
                ? "grid-cols-1 md:grid-cols-2 lg:grid-cols-3"
                : "grid-cols-1 md:grid-cols-2"
            }`}
          >
            {services.map((service, i) => (
              <ServiceCard key={service.title} service={service} index={i} />
            ))}
          </div>

          {/* CTA under cards */}
          <Reveal animation="fade-up" delay={0.3}>
            <div className="mt-12 flex flex-col sm:flex-row items-start sm:items-center gap-4">
              <a href="/contact" className="btn-profile btn-lens-flare">
                Get a Free Quote
              </a>
              <a href={`tel:${siteConfig.phone}`} className="btn-profile-ghost">
                Call {siteConfig.phone}
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ============================================
          FAQ SECTION
          ============================================ */}
      <section className="section-standard section-bg-texture relative z-10 mist-fade-top">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 relative z-10">
          <Reveal animation="scale-up">
            <span className="badge-label mb-4 block">Common Questions</span>
          </Reveal>
          <Reveal animation="fade-up" delay={0.1}>
            <h2 className="type-section text-base-content mb-8">
              Frequently Asked Questions
            </h2>
          </Reveal>
          <FAQAccordion faqs={faqs} />
        </div>
      </section>
    </>
  );
}
