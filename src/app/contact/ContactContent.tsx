"use client";

import { useState, type FormEvent } from "react";
import { Phone, Mail, MapPin, Clock } from "lucide-react";
import Reveal from "@/components/Reveal";
import { siteConfig } from "@/config/site";

type FormStatus = "idle" | "submitting" | "success" | "error";

export default function ContactContent() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    serviceType: "",
    propertyType: "",
    message: "",
  });
  const [status, setStatus] = useState<FormStatus>("idle");
  const [errorMessage, setErrorMessage] = useState("");

  function handleChange(
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setStatus("submitting");
    setErrorMessage("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || "Something went wrong");
      }

      setStatus("success");
      setFormData({
        name: "",
        email: "",
        phone: "",
        serviceType: "",
        propertyType: "",
        message: "",
      });
    } catch (err) {
      setStatus("error");
      setErrorMessage(
        err instanceof Error ? err.message : "Failed to send message"
      );
    }
  }

  const inputClasses =
    "w-full px-4 py-3 bg-base-200 border border-base-300 rounded text-base-content type-body placeholder:text-base-content/40 focus:border-primary focus:outline-none transition-colors";
  const labelClasses = "type-small text-base-content/60 mb-1 block";

  return (
    <>
      {/* Page Hero */}
      <section className="section-compact section-bg-deep pt-24">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <Reveal animation="fade-up">
            <span className="badge-label">Get In Touch</span>
          </Reveal>
          <Reveal animation="fade-up" delay={0.1}>
            <h1 className="type-section mt-4">Contact Us</h1>
          </Reveal>
        </div>
      </section>

      {/* Map Section */}
      <section className="w-full">
        <Reveal animation="scale-up">
          <div className="max-w-6xl mx-auto px-4">
            <div className="w-full h-[300px] md:h-[400px] rounded-lg overflow-hidden border border-base-300">
              <iframe
                src={siteConfig.location.mapEmbedUrl}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title={`${siteConfig.name} service area — ${siteConfig.location.city}, ${siteConfig.location.province}`}
              />
            </div>
          </div>
        </Reveal>
      </section>

      {/* Form + Contact Info */}
      <section className="section-standard section-bg-gradient">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid md:grid-cols-5 gap-8 items-start">
            {/* Form — 3 cols */}
            <Reveal animation="slide-left" className="md:col-span-3">
              <div className="card-featured p-6 md:p-8">
                <h2 className="type-card mb-6">Request a Free Quote</h2>

                {status === "success" ? (
                  <div className="rounded border border-accent/30 bg-accent/10 px-6 py-8 text-center">
                    <p className="type-card text-accent mb-2">
                      Request Received
                    </p>
                    <p className="type-body text-base-content/70">
                      Thank you for reaching out. We will get back to you within
                      one business day.
                    </p>
                    <button
                      type="button"
                      onClick={() => setStatus("idle")}
                      className="btn-profile type-small mt-6"
                    >
                      Send Another Request
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    {/* Name */}
                    <div>
                      <label htmlFor="name" className={labelClasses}>
                        Name *
                      </label>
                      <input
                        id="name"
                        name="name"
                        type="text"
                        required
                        placeholder="Your full name"
                        value={formData.name}
                        onChange={handleChange}
                        className={inputClasses}
                      />
                    </div>

                    {/* Email */}
                    <div>
                      <label htmlFor="email" className={labelClasses}>
                        Email *
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        required
                        placeholder="you@example.com"
                        value={formData.email}
                        onChange={handleChange}
                        className={inputClasses}
                      />
                    </div>

                    {/* Phone */}
                    <div>
                      <label htmlFor="phone" className={labelClasses}>
                        Phone
                      </label>
                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        placeholder="(705) 555-0000"
                        value={formData.phone}
                        onChange={handleChange}
                        className={inputClasses}
                      />
                    </div>

                    {/* Service Type */}
                    <div>
                      <label htmlFor="serviceType" className={labelClasses}>
                        Service Type
                      </label>
                      <select
                        id="serviceType"
                        name="serviceType"
                        value={formData.serviceType}
                        onChange={handleChange}
                        className={inputClasses}
                      >
                        <option value="">Select a service</option>
                        <option value="Pressure Washing">
                          Pressure Washing
                        </option>
                        <option value="Soft Washing">Soft Washing</option>
                        <option value="Deck & Fence Restoration">
                          Deck &amp; Fence Restoration
                        </option>
                        <option value="Roof Cleaning">Roof Cleaning</option>
                        <option value="Commercial Cleaning">
                          Commercial Cleaning
                        </option>
                        <option value="Other">Other</option>
                      </select>
                    </div>

                    {/* Property Type */}
                    <div>
                      <label htmlFor="propertyType" className={labelClasses}>
                        Property Type
                      </label>
                      <select
                        id="propertyType"
                        name="propertyType"
                        value={formData.propertyType}
                        onChange={handleChange}
                        className={inputClasses}
                      >
                        <option value="">Select property type</option>
                        <option value="Residential">Residential</option>
                        <option value="Commercial">Commercial</option>
                        <option value="Rental Property">Rental Property</option>
                        <option value="Cottage/Seasonal">
                          Cottage / Seasonal
                        </option>
                      </select>
                    </div>

                    {/* Message */}
                    <div>
                      <label htmlFor="message" className={labelClasses}>
                        Message
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        rows={4}
                        placeholder="Tell us about your project..."
                        value={formData.message}
                        onChange={handleChange}
                        className={inputClasses}
                      />
                    </div>

                    {/* Error */}
                    {status === "error" && (
                      <p className="type-small text-error">{errorMessage}</p>
                    )}

                    {/* Submit */}
                    <button
                      type="submit"
                      disabled={status === "submitting"}
                      className="btn-profile type-small w-full disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {status === "submitting"
                        ? "Sending..."
                        : "Send Request"}
                    </button>
                  </form>
                )}
              </div>
            </Reveal>

            {/* Contact Info — 2 cols */}
            <Reveal
              animation="slide-right"
              delay={0.15}
              className="md:col-span-2"
            >
              <div className="space-y-4">
                {/* Phone */}
                <div className="card-standard p-5">
                  <Phone className="w-5 h-5 text-accent mb-3" />
                  <h3 className="type-card mb-1">Call Us</h3>
                  <a
                    href={`tel:${siteConfig.phone.replace(/[^\d+]/g, "")}`}
                    className="type-body text-base-content/70 hover:text-accent transition-colors"
                  >
                    {siteConfig.phone}
                  </a>
                </div>

                {/* Email */}
                <div className="card-standard p-5">
                  <Mail className="w-5 h-5 text-accent mb-3" />
                  <h3 className="type-card mb-1">Email Us</h3>
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="type-body text-base-content/70 hover:text-accent transition-colors"
                  >
                    {siteConfig.email}
                  </a>
                </div>

                {/* Location */}
                <div className="card-standard p-5">
                  <MapPin className="w-5 h-5 text-accent mb-3" />
                  <h3 className="type-card mb-1">Visit Us</h3>
                  <p className="type-body text-base-content/70">
                    {siteConfig.location.city}, {siteConfig.location.province}
                  </p>
                  <p className="type-small text-base-content/50 mt-1">
                    Serving {siteConfig.location.serviceArea}
                  </p>
                </div>

                {/* Hours */}
                <div className="card-standard p-5">
                  <Clock className="w-5 h-5 text-accent mb-3" />
                  <h3 className="type-card mb-1">Hours</h3>
                  <p className="type-body text-base-content/70">
                    Monday &ndash; Saturday: 7:00 AM &ndash; 7:00 PM
                  </p>
                  <p className="type-body text-base-content/70">
                    Sunday: By Appointment
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
