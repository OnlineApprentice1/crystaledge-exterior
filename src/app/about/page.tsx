import type { Metadata } from "next";
import Image from "next/image";
import { Shield, Award, MapPin } from "lucide-react";
import Reveal from "@/components/Reveal";
import StaggerGroup from "@/components/StaggerGroup";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "Meet the team behind CrystalEdge Exterior Cleaning. Family-owned pressure washing in Peterborough since 2018.",
};

const values = [
  {
    icon: Shield,
    title: "Surface-Safe Methods",
    description:
      "Every material gets the right pressure and cleaning method. No shortcuts, no damage.",
  },
  {
    icon: Award,
    title: "Certified Techniques",
    description:
      "Trained and certified in low-pressure soft washing — the method shingle manufacturers recommend.",
  },
  {
    icon: MapPin,
    title: "Locally Rooted",
    description:
      "Born and based in Peterborough. We know the climate, the materials, and the community.",
  },
];

export default function AboutPage() {
  return (
    <>
      {/* Page Hero — compact */}
      <section className="section-compact section-bg-deep pt-24">
        <div className="mx-auto max-w-5xl px-4 text-center">
          <Reveal animation="fade-up">
            <span className="badge-label mb-3 inline-block">Our Story</span>
          </Reveal>
          <Reveal animation="fade-up" delay={0.1}>
            <h1 className="type-section">About Us</h1>
          </Reveal>
        </div>
      </section>

      {/* Feature Image — full width */}
      <section className="section-compact section-bg-deep">
        <div className="mx-auto max-w-6xl px-4">
          <Reveal animation="clip-reveal">
            <div className="relative aspect-video lg:aspect-[21/9] overflow-hidden rounded-lg">
              <Image
                src="https://images.unsplash.com/photo-1521791136064-7986c2920216?w=1920&h=800&fit=crop&q=80"
                alt={`The ${siteConfig.name} team at work in ${siteConfig.location.city}`}
                fill
                className="object-cover"
                sizes="(max-width: 1280px) 100vw, 1280px"
                priority
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Pull Quote + Magazine Body */}
      <section className="section-standard section-bg-gradient">
        <div className="mx-auto max-w-5xl px-4">
          {/* Pull Quote — offset right */}
          <Reveal animation="slide-right" delay={0.1}>
            <blockquote className="mb-12 ml-auto max-w-lg border-l-2 border-accent pl-4 italic">
              <p className="type-body-lg text-accent">
                &ldquo;We don&rsquo;t just clean surfaces — we restore them.&rdquo;
              </p>
            </blockquote>
          </Reveal>

          {/* Magazine-style body text */}
          <Reveal animation="fade-up" delay={0.2}>
            <div className="columns-1 gap-8 md:columns-2 type-body text-base-content/80 [&>p]:mb-6">
              <p className="[&::first-letter]:float-left [&::first-letter]:type-hero [&::first-letter]:text-primary [&::first-letter]:mr-2 [&::first-letter]:leading-none [&::first-letter]:font-bold">
                Marcus Webb started CrystalEdge in 2018 with a truck, a pressure
                washer, and a straightforward promise: leave every property
                looking better than he found it.
              </p>

              <p>
                What began as weekend jobs for neighbours in Peterborough quickly
                grew into a full-service exterior cleaning operation. Today, the
                CrystalEdge crew handles over 400 properties a year across
                Peterborough, Kawartha Lakes, and Northumberland County.
              </p>

              <p>
                The difference is in the details. While most pressure washing
                companies blast every surface the same way, we match our
                technique to the material. Soft wash for siding. Low pressure for
                wood. Full power for concrete. Every surface gets the treatment
                it needs, not a one-size-fits-all approach.
              </p>

              <p>
                We invested early in professional-grade equipment and certified
                soft-wash training because we saw too many crews damaging siding
                and wood with excessive pressure. Our clients trust us with their
                homes, cottages, and commercial properties because we&rsquo;ve
                earned that trust one job at a time.
              </p>

              <p>
                Being local matters. We know Peterborough&rsquo;s mix of
                heritage brick and modern vinyl. We understand the toll that
                Kawartha winters take on decks and driveways. And we show up when
                we say we will — because your time matters as much as ours.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Values Grid */}
      <section className="section-standard section-bg-texture">
        <div className="mx-auto max-w-5xl px-4">
          <Reveal animation="fade-up">
            <div className="mb-10 text-center">
              <span className="badge-label mb-3 inline-block">What Drives Us</span>
              <h2 className="type-section">Our Values</h2>
            </div>
          </Reveal>

          <StaggerGroup
            staggerDelay={0.15}
            className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
          >
            {values.map((value) => (
              <Reveal key={value.title} animation="scale-up">
                <div className="card-standard flex flex-col items-start gap-4 p-6">
                  <div className="flex h-12 w-12 items-center justify-center rounded-md bg-primary/10">
                    <value.icon className="h-6 w-6 text-primary" strokeWidth={1.5} />
                  </div>
                  <h3 className="type-card">{value.title}</h3>
                  <p className="type-body text-base-content/70">
                    {value.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </StaggerGroup>
        </div>
      </section>
    </>
  );
}
