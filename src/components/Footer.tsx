import Link from "next/link";
import { siteConfig } from "@/config/site";
import { Phone, Mail, MapPin, Droplets } from "lucide-react";

const services = [
  { href: "/services#pressure-washing", label: "Pressure Washing" },
  { href: "/services#soft-washing", label: "Soft Washing" },
  { href: "/services#deck-fence", label: "Deck & Fence Restoration" },
  { href: "/services#roof-cleaning", label: "Roof Cleaning" },
  { href: "/services#commercial", label: "Commercial Cleaning" },
];

const quickLinks = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function Footer() {
  return (
    <footer className="bg-base-200 border-t border-base-300">
      <div className="divider-profile mx-4 sm:mx-6 lg:mx-8" aria-hidden="true" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <Droplets className="w-5 h-5 text-primary" />
              <span className="type-card font-bold text-primary">{siteConfig.name}</span>
            </div>
            <p className="type-small text-base-content/60 max-w-xs">{siteConfig.description}</p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="badge-label mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="type-small text-base-content/60 hover:text-primary transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="badge-label mb-4">Services</h4>
            <ul className="space-y-2">
              {services.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="type-small text-base-content/60 hover:text-primary transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="badge-label mb-4">Contact</h4>
            <ul className="space-y-3">
              <li>
                <a href={`tel:${siteConfig.phone}`} className="type-small text-base-content/60 hover:text-primary transition-colors inline-flex items-center gap-2">
                  <Phone className="w-4 h-4 text-accent" />
                  {siteConfig.phone}
                </a>
              </li>
              <li>
                <a href={`mailto:${siteConfig.email}`} className="type-small text-base-content/60 hover:text-primary transition-colors inline-flex items-center gap-2">
                  <Mail className="w-4 h-4 text-accent" />
                  {siteConfig.email}
                </a>
              </li>
              <li className="type-small text-base-content/60 inline-flex items-center gap-2">
                <MapPin className="w-4 h-4 text-accent" />
                {siteConfig.location.city}, {siteConfig.location.province}
              </li>
              <li className="type-small text-base-content/40 mt-1">
                Serving {siteConfig.location.serviceArea}
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-10 pt-6 border-t border-base-300/50 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="type-caption text-base-content/40">
            &copy; {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
          </p>
          <div className="flex gap-4">
            <Link href="/privacy" className="type-caption text-base-content/40 hover:text-primary transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="type-caption text-base-content/40 hover:text-primary transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
