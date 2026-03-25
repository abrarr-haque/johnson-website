"use client";

import { useState, FormEvent } from "react";
import SectionHeading from "@/components/ui/SectionHeading";
import AnimateOnScroll from "@/components/ui/AnimateOnScroll";
import Button from "@/components/ui/Button";
import { SITE } from "@/lib/constants";
import { Phone, Mail, MapPin, ExternalLink, Send } from "lucide-react";

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);

    const form = e.currentTarget;
    const data = new FormData(form);

    try {
      await fetch(`https://formspree.io/f/${SITE.formspreeId}`, {
        method: "POST",
        body: data,
        headers: { Accept: "application/json" },
      });
      setSubmitted(true);
    } catch {
      alert("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="section-padding bg-cream">
      <div className="container-max">
        <SectionHeading
          eyebrow="Contact"
          title="Let&apos;s Start a Conversation"
          subtitle="Reach out to discuss your mortgage needs or explore a referral partnership."
        />

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Form + Info */}
          <AnimateOnScroll direction="left">
            <div>
              {submitted ? (
                <div className="bg-white rounded-xl p-8 text-center">
                  <div className="w-16 h-16 bg-gold/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Send className="w-8 h-8 text-gold" />
                  </div>
                  <h3 className="text-h3-mobile md:text-h3 font-heading text-navy mb-2">
                    Message Sent!
                  </h3>
                  <p className="text-slate">
                    Thank you for reaching out. I&apos;ll get back to you within 24 hours.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <label htmlFor="name" className="block text-body-sm font-medium text-navy mb-1">
                      Name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      className="w-full px-4 py-3 rounded-lg border border-gray-200 bg-white focus:outline-none focus:ring-2 focus:ring-gold/30 focus:border-gold transition-all"
                      placeholder="Your full name"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-body-sm font-medium text-navy mb-1">
                      Email *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      className="w-full px-4 py-3 rounded-lg border border-gray-200 bg-white focus:outline-none focus:ring-2 focus:ring-gold/30 focus:border-gold transition-all"
                      placeholder="your@email.com"
                    />
                  </div>
                  <div>
                    <label htmlFor="phone" className="block text-body-sm font-medium text-navy mb-1">
                      Phone
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      className="w-full px-4 py-3 rounded-lg border border-gray-200 bg-white focus:outline-none focus:ring-2 focus:ring-gold/30 focus:border-gold transition-all"
                      placeholder="(optional)"
                    />
                  </div>
                  <div>
                    <label htmlFor="message" className="block text-body-sm font-medium text-navy mb-1">
                      Message *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      required
                      rows={4}
                      className="w-full px-4 py-3 rounded-lg border border-gray-200 bg-white focus:outline-none focus:ring-2 focus:ring-gold/30 focus:border-gold transition-all resize-none"
                      placeholder="Tell me about your mortgage needs or partnership interest..."
                    />
                  </div>
                  <Button type="submit" disabled={loading} className="w-full">
                    {loading ? "Sending..." : "Send Message"}
                  </Button>
                </form>
              )}

              {/* Contact info */}
              <div className="mt-8 grid sm:grid-cols-2 gap-4 text-body-sm">
                <a
                  href={`tel:${SITE.phone}`}
                  className="flex items-center gap-3 text-slate hover:text-gold transition-colors"
                >
                  <Phone className="w-5 h-5 text-gold" />
                  {SITE.phone}
                </a>
                <a
                  href={`mailto:${SITE.email}`}
                  className="flex items-center gap-3 text-slate hover:text-gold transition-colors"
                >
                  <Mail className="w-5 h-5 text-gold" />
                  {SITE.email}
                </a>
                <span className="flex items-center gap-3 text-slate">
                  <MapPin className="w-5 h-5 text-gold flex-shrink-0" />
                  {SITE.address}
                </span>
                <a
                  href={SITE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-slate hover:text-gold transition-colors"
                >
                  <ExternalLink className="w-5 h-5 text-gold" />
                  LinkedIn
                </a>
              </div>
            </div>
          </AnimateOnScroll>

          {/* Calendly placeholder */}
          <AnimateOnScroll direction="right">
            <div className="bg-white rounded-xl p-8 border border-gray-200 h-full min-h-[500px] flex flex-col items-center justify-center">
              <div className="text-center text-slate">
                <div className="w-20 h-20 bg-gold/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-10 h-10 text-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                </div>
                <h3 className="text-h3-mobile md:text-h3 font-heading text-navy mb-2">
                  Book a Time
                </h3>
                <p className="text-body-sm text-slate mb-6">
                  Calendly scheduling widget will appear here once your Calendly URL is configured.
                </p>
                <Button href={SITE.calendlyUrl} size="md">
                  Open Scheduler
                </Button>
              </div>
            </div>
          </AnimateOnScroll>
        </div>
      </div>
    </section>
  );
}
