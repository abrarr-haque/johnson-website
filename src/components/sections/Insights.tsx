"use client";

import SectionHeading from "@/components/ui/SectionHeading";
import AnimateOnScroll from "@/components/ui/AnimateOnScroll";
import { INSIGHTS } from "@/lib/constants";
import { ArrowRight } from "lucide-react";

export default function Insights() {
  return (
    <section id="insights" className="section-padding bg-white">
      <div className="container-max">
        <SectionHeading
          eyebrow="Insights"
          title="Mortgage Intelligence"
          subtitle="Thought leadership and practical advice for advisors, accountants, and homebuyers."
        />
        <div className="grid md:grid-cols-3 gap-6">
          {INSIGHTS.map((article, i) => (
            <AnimateOnScroll key={article.title} delay={i * 0.1}>
              <div className="group bg-cream rounded-xl overflow-hidden hover:shadow-md hover:-translate-y-1 transition-all duration-300 border border-gray-200 hover:border-gold/20 h-full flex flex-col">
                {/* Placeholder image area */}
                <div className="h-48 bg-gradient-to-br from-navy/5 to-gold/10 flex items-center justify-center">
                  <span className="text-body-sm text-slate/50 uppercase tracking-wider">
                    Article Image
                  </span>
                </div>
                <div className="p-6 flex flex-col flex-grow">
                  <span className="text-eyebrow text-gold uppercase tracking-widest mb-2">
                    {article.tag}
                  </span>
                  <h3 className="text-body-lg font-heading font-semibold text-navy mb-3 group-hover:text-gold transition-colors">
                    {article.title}
                  </h3>
                  <p className="text-slate text-body-sm leading-relaxed flex-grow">
                    {article.excerpt}
                  </p>
                  <div className="mt-4 flex items-center gap-2 text-gold text-body-sm font-medium group-hover:gap-3 transition-all">
                    Read More <ArrowRight className="w-4 h-4" />
                  </div>
                </div>
              </div>
            </AnimateOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
