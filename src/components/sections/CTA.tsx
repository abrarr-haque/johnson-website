"use client";

import AnimateOnScroll from "@/components/ui/AnimateOnScroll";
import Button from "@/components/ui/Button";
import { SITE } from "@/lib/constants";

export default function CTA() {
  return (
    <section className="py-14 sm:py-16 lg:py-20 bg-gradient-to-r from-gold to-gold-light relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.15),transparent_50%)]" />
      <div className="container-max px-4 sm:px-6 lg:px-8 relative z-10">
        <AnimateOnScroll>
          <div className="text-center">
            <h2 className="text-h2-mobile md:text-h2 text-white mb-4">
              Ready to Elevate Your Clients&apos; Mortgage Experience?
            </h2>
            <p className="text-white/90 text-body-lg mb-8 max-w-2xl mx-auto">
              Whether you&apos;re a financial advisor looking for a trusted partner or a homebuyer seeking expert guidance, let&apos;s talk strategy.
            </p>
            <Button
              href={SITE.calendlyUrl}
              variant="outline"
              size="lg"
              className="border-white text-white hover:bg-white hover:text-gold"
            >
              Schedule a Call
            </Button>
          </div>
        </AnimateOnScroll>
      </div>
    </section>
  );
}
