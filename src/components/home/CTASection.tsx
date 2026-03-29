import Link from "next/link";
import { siteConfig } from "@/config/site";

export default function CTASection() {
  return (
    <section className="section-spacious section-bg-deep frost-grain relative">
      <div className="relative z-10 max-w-2xl mx-auto px-4 sm:px-6">
        <div className="glass-panel text-center p-8 md:p-12">
          <span className="badge-label mb-6 inline-block">
            Ready to Get Started?
          </span>

          <h2 className="type-section text-base-content mt-4 mb-4">
            Your Property Deserves to Shine
          </h2>

          <p className="type-body-lg text-base-content/70 max-w-lg mx-auto mb-8">
            From driveways to rooftops, we bring the clean back. Book a free
            on-site estimate and see the CrystalEdge difference.
          </p>

          <Link href="/contact" className="btn-profile btn-lens-flare inline-block">
            Get Your Free Quote
          </Link>

          <p className="type-small text-accent mt-6">
            Or call us at{" "}
            <a
              href={`tel:${siteConfig.phone.replace(/[^+\d]/g, "")}`}
              className="underline underline-offset-4 decoration-accent/40 hover:decoration-accent transition-colors duration-200"
            >
              {siteConfig.phone}
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
