import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
};

export default function PrivacyPage() {
  return (
    <section className="section-standard section-bg-deep pt-24">
      <div className="max-w-3xl mx-auto px-4">
        <h1 className="type-section mb-2">Privacy Policy</h1>
        <p className="type-small text-base-content/50 mb-10">
          Last updated: March 2026
        </p>

        <div className="space-y-8">
          <div>
            <h2 className="type-card mb-4">Introduction</h2>
            <p className="type-body text-base-content/80">
              CrystalEdge Exterior Cleaning (&ldquo;we,&rdquo; &ldquo;us,&rdquo;
              or &ldquo;our&rdquo;) is committed to protecting your privacy. This
              Privacy Policy explains how we collect, use, disclose, and safeguard
              your personal information when you visit our website or use our
              services, in accordance with the Personal Information Protection and
              Electronic Documents Act (PIPEDA) and applicable provincial privacy
              legislation.
            </p>
          </div>

          <div>
            <h2 className="type-card mb-4">Information We Collect</h2>
            <p className="type-body text-base-content/80 mb-3">
              We may collect personal information that you voluntarily provide to
              us, including:
            </p>
            <ul className="list-disc list-inside type-body text-base-content/80 space-y-1.5 ml-2">
              <li>Name, email address, and phone number (via our contact form)</li>
              <li>Address or service location (when requesting a quote or booking)</li>
              <li>Details about your property and the exterior cleaning services you require</li>
              <li>Any additional information you include in your message to us</li>
            </ul>
            <p className="type-body text-base-content/80 mt-3">
              We also automatically collect certain technical information when you
              visit our website, including your IP address, browser type, operating
              system, and pages visited. This information is collected through
              cookies and similar technologies.
            </p>
          </div>

          <div>
            <h2 className="type-card mb-4">How We Use Your Information</h2>
            <p className="type-body text-base-content/80 mb-3">
              We use the personal information we collect for the following purposes:
            </p>
            <ul className="list-disc list-inside type-body text-base-content/80 space-y-1.5 ml-2">
              <li>To respond to your enquiries and provide requested services</li>
              <li>To send you quotes, invoices, and service-related communications</li>
              <li>To schedule and coordinate pressure washing and exterior cleaning appointments</li>
              <li>To improve our website and services</li>
              <li>To comply with legal obligations</li>
            </ul>
            <p className="type-body text-base-content/80 mt-3">
              We do not sell, rent, or trade your personal information to third
              parties for marketing purposes.
            </p>
          </div>

          <div>
            <h2 className="type-card mb-4">Third-Party Sharing</h2>
            <p className="type-body text-base-content/80">
              We may share your personal information with trusted third-party
              service providers who assist us in operating our website, processing
              payments, or delivering services to you. These providers are
              contractually obligated to protect your information and may only use
              it for the purposes we specify. We may also disclose your information
              if required by law or to protect our legal rights.
            </p>
          </div>

          <div>
            <h2 className="type-card mb-4">Data Retention</h2>
            <p className="type-body text-base-content/80">
              We retain your personal information only for as long as necessary to
              fulfil the purposes for which it was collected, provide our services,
              and comply with legal obligations. When your information is no longer
              needed, we will securely delete or anonymise it.
            </p>
          </div>

          <div>
            <h2 className="type-card mb-4">Cookies</h2>
            <p className="type-body text-base-content/80">
              Our website may use cookies and similar tracking technologies to
              enhance your browsing experience and analyse website traffic. You can
              control cookie settings through your browser preferences. Disabling
              cookies may limit certain features of our website.
            </p>
          </div>

          <div>
            <h2 className="type-card mb-4">Data Security</h2>
            <p className="type-body text-base-content/80">
              We implement appropriate technical and organisational measures to
              protect your personal information against unauthorised access,
              alteration, disclosure, or destruction. However, no method of
              transmission over the Internet or electronic storage is 100% secure.
            </p>
          </div>

          <div>
            <h2 className="type-card mb-4">Consent</h2>
            <p className="type-body text-base-content/80">
              By using our website or submitting your personal information through
              our contact form, you consent to the collection, use, and disclosure
              of your information as described in this Privacy Policy. You may
              withdraw your consent at any time by contacting us, subject to legal
              or contractual restrictions.
            </p>
          </div>

          <div>
            <h2 className="type-card mb-4">Your Rights</h2>
            <p className="type-body text-base-content/80">
              Under PIPEDA, you have the right to access, correct, or request
              deletion of your personal information held by us. To exercise these
              rights, please contact us using the information below. We will respond
              to your request within 30 days.
            </p>
          </div>

          <div>
            <h2 className="type-card mb-4">Changes to This Policy</h2>
            <p className="type-body text-base-content/80">
              We may update this Privacy Policy from time to time. Any changes will
              be posted on this page with an updated revision date. We encourage you
              to review this policy periodically.
            </p>
          </div>

          <div>
            <h2 className="type-card mb-4">Contact Us</h2>
            <p className="type-body text-base-content/80">
              If you have any questions about this Privacy Policy or our data
              practices, please contact us:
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
