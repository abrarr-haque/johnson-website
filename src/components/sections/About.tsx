"use client";

import AnimateOnScroll from "@/components/ui/AnimateOnScroll";
import { CREDENTIALS } from "@/lib/constants";

export default function About() {
  return (
    <section id="about" className="section-padding bg-white">
      <div className="container-max">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Photo placeholder */}
          <AnimateOnScroll direction="left">
            <div className="w-full aspect-[4/5] max-w-md mx-auto rounded-2xl overflow-hidden shadow-xl">
              <img
                src="/images/johnson-headshot.jpg"
                alt="Johnson Andrews"
                className="w-full h-full object-cover object-top"
              />
            </div>
          </AnimateOnScroll>

          {/* Bio */}
          <AnimateOnScroll direction="right">
            <p className="text-eyebrow text-gold uppercase tracking-widest mb-4">
              About Johnson
            </p>
            <h2 className="text-h2-mobile md:text-h2 text-navy mb-6">
              From the Ice to the Boardroom
            </h2>
            <div className="space-y-4 text-slate leading-relaxed">
              <p>
                Before I became a mortgage professional, I was a semi-professional hockey player in the Ontario Hockey League. The discipline, work ethic, and competitive drive I developed on the ice translated directly into my approach to finance.
              </p>
              <p>
                With an MBA in Finance and a BBA, I bring an analytical mindset to every mortgage. I don&apos;t see lending as a standalone transaction — I see it as a critical piece of your broader financial strategy. That&apos;s why financial advisors and accountants trust me with their clients.
              </p>
              <p>
                Over 8+ years and $1B+ funded, I&apos;ve built my practice on one principle: your mortgage should work for your financial plan, not against it.
              </p>
            </div>

            {/* Credential pills */}
            <div className="flex flex-wrap gap-3 mt-8">
              {CREDENTIALS.map((cred) => (
                <span
                  key={cred}
                  className="px-4 py-2 bg-navy/5 text-navy text-body-sm font-medium rounded-full"
                >
                  {cred}
                </span>
              ))}
            </div>
          </AnimateOnScroll>
        </div>
      </div>
    </section>
  );
}
