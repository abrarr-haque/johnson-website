"use client";

import SectionHeading from "@/components/ui/SectionHeading";
import AnimateOnScroll from "@/components/ui/AnimateOnScroll";
import { PROCESS_STEPS } from "@/lib/constants";

export default function Process() {
  return (
    <section id="process" className="section-padding bg-white">
      <div className="container-max">
        <SectionHeading
          eyebrow="Process"
          title="How I Work"
          subtitle="A clear, four-step approach that keeps you informed and confident from start to finish."
        />

        {/* Desktop timeline */}
        <div className="hidden md:grid grid-cols-4 gap-8 relative">
          {/* Connecting line */}
          <div className="absolute top-8 left-[12.5%] right-[12.5%] h-0.5 bg-gold/20" />

          {PROCESS_STEPS.map((step, i) => (
            <AnimateOnScroll key={step.step} delay={i * 0.15}>
              <div className="text-center relative">
                <div className="w-16 h-16 bg-gold text-white rounded-full flex items-center justify-center text-lg font-heading font-semibold mx-auto mb-5 relative z-10 shadow-lg">
                  {step.step}
                </div>
                <h3 className="text-body-lg font-heading font-semibold text-navy mb-3">
                  {step.title}
                </h3>
                <p className="text-slate text-body-sm leading-relaxed">
                  {step.description}
                </p>
              </div>
            </AnimateOnScroll>
          ))}
        </div>

        {/* Mobile vertical timeline */}
        <div className="md:hidden space-y-8 relative pl-12">
          <div className="absolute left-5 top-0 bottom-0 w-0.5 bg-gold/20" />
          {PROCESS_STEPS.map((step, i) => (
            <AnimateOnScroll key={step.step} delay={i * 0.1} direction="left">
              <div className="relative">
                <div className="absolute -left-12 top-0 w-10 h-10 bg-gold text-white rounded-full flex items-center justify-center text-body-sm font-heading font-semibold z-10">
                  {step.step}
                </div>
                <h3 className="text-body-lg font-heading font-semibold text-navy mb-2">
                  {step.title}
                </h3>
                <p className="text-slate text-body-sm leading-relaxed">
                  {step.description}
                </p>
              </div>
            </AnimateOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
