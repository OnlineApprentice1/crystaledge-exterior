import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Service",
};

export default function TermsPage() {
  return (
    <section className="section-standard section-bg-deep pt-24">
      <div className="max-w-3xl mx-auto px-4">
        <h1 className="type-section mb-2">Terms of Service</h1>
        <p className="type-small text-base-content/50 mb-10">
          Last updated: March 2026
        </p>

        <div className="space-y-8">
          <div>
            <h2 className="type-card mb-4">Acceptance of Terms</h2>
            <p className="type-body text-base-content/80">
              By accessing our website or using the services provided by
              CrystalEdge Exterior Cleaning, you agree to be bound by these Terms
              of Service. If you do not agree to these terms, please do not use our
              services. We reserve the right to update or modify these terms at any
              time, and your continued use of our services constitutes acceptance of
              any changes.
            </p>
          </div>

          <div>
            <h2 className="type-card mb-4">Services</h2>
            <p className="type-body text-base-content/80">
              CrystalEdge Exterior Cleaning provides professional pressure washing,
              soft washing, and exterior cleaning services in the Peterborough,
              Ontario area. All services are subject to availability and may vary
              based on location, season, weather conditions, and project scope. We
              reserve the right to refuse service at our discretion.
            </p>
          </div>

          <div>
            <h2 className="type-card mb-4">Quotes and Pricing</h2>
            <p className="type-body text-base-content/80">
              All quotes provided are estimates based on the information available
              at the time of assessment. Final pricing may be adjusted based on the
              actual scope of work, surface conditions, accessibility, and materials
              required. We will communicate any changes before proceeding. Quotes
              are valid for 30 days from the date of issue unless otherwise
              specified.
            </p>
          </div>

          <div>
            <h2 className="type-card mb-4">Payment Terms</h2>
            <p className="type-body text-base-content/80">
              Payment terms will be outlined in your service agreement. A deposit
              may be required before work begins on larger projects. The remaining
              balance is due upon completion of the agreed-upon work unless other
              arrangements have been made in writing. Late payments may be subject
              to interest charges as permitted by Ontario law.
            </p>
          </div>

          <div>
            <h2 className="type-card mb-4">Scheduling and Cancellation</h2>
            <p className="type-body text-base-content/80">
              Exterior cleaning services are weather-dependent. We reserve the right
              to reschedule appointments due to inclement weather or unsafe
              conditions. If you need to cancel a scheduled service, please provide
              at least 48 hours&apos; notice. Cancellations with less than 48
              hours&apos; notice may be subject to a cancellation fee. Deposits may
              be non-refundable depending on work already completed or materials
              purchased.
            </p>
          </div>

          <div>
            <h2 className="type-card mb-4">Satisfaction Guarantee</h2>
            <p className="type-body text-base-content/80">
              We take pride in our work and strive for your complete satisfaction.
              If you are not satisfied with the results of our service, please
              contact us within 48 hours of completion. We will review the concern
              and, at our discretion, re-clean the affected area at no additional
              charge. This guarantee does not cover pre-existing stains, damage, or
              conditions beyond the scope of the original service agreement.
            </p>
          </div>

          <div>
            <h2 className="type-card mb-4">Property Access and Preparation</h2>
            <p className="type-body text-base-content/80">
              You agree to provide reasonable access to the areas requiring
              cleaning. Please ensure that vehicles, furniture, plants, and personal
              belongings are moved away from the work area before our arrival. We
              are not responsible for damage to items left in the work zone or for
              pre-existing damage to surfaces.
            </p>
          </div>

          <div>
            <h2 className="type-card mb-4">Limitation of Liability</h2>
            <p className="type-body text-base-content/80">
              To the fullest extent permitted by law, CrystalEdge Exterior Cleaning
              shall not be liable for any indirect, incidental, special,
              consequential, or punitive damages arising from your use of our
              services. Our total liability for any claim shall not exceed the total
              amount paid for the specific service in question. We carry appropriate
              commercial liability insurance for your protection.
            </p>
          </div>

          <div>
            <h2 className="type-card mb-4">Intellectual Property</h2>
            <p className="type-body text-base-content/80">
              All content on this website, including text, images, logos, and
              design, is the property of CrystalEdge Exterior Cleaning and is
              protected by Canadian copyright law. You may not reproduce,
              distribute, or use any content from this website without our prior
              written consent.
            </p>
          </div>

          <div>
            <h2 className="type-card mb-4">Governing Law</h2>
            <p className="type-body text-base-content/80">
              These Terms of Service are governed by and construed in accordance
              with the laws of the Province of Ontario and the federal laws of
              Canada applicable therein. Any dispute arising from these terms shall
              be subject to the exclusive jurisdiction of the courts of the Province
              of Ontario.
            </p>
          </div>

          <div>
            <h2 className="type-card mb-4">Contact Us</h2>
            <p className="type-body text-base-content/80">
              If you have any questions about these Terms of Service, please
              contact us:
            </p>
            <ul className="list-none type-body text-base-content/80 mt-3 space-y-1.5">
              <li><strong>CrystalEdge Exterior Cleaning</strong></li>
              <li>Peterborough, Ontario</li>
              <li>Phone: (705) 555-0147</li>
              <li>Email: info@crystaledgecleaning.ca</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
