"use client";

import SectionHeading from "@/components/ui/SectionHeading";
import AnimateOnScroll from "@/components/ui/AnimateOnScroll";
import CountUp from "@/components/ui/CountUp";
import { AWARDS, STATS } from "@/lib/constants";
import { Trophy } from "lucide-react";

export default function Results() {
  return (
    <section id="results" className="section-padding bg-charcoal">
      <div className="container-max">
        <SectionHeading
          eyebrow="Results"
          title="Numbers That Speak for Themselves"
          subtitle="A track record built on consistent performance and industry recognition."
          light
        />

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16">
          {STATS.map((stat, i) => (
            <AnimateOnScroll key={stat.label} delay={i * 0.1}>
              <div className="text-center">
                <p className="text-h2-mobile md:text-h2 font-heading text-gold">
                  <CountUp
                    end={stat.value}
                    prefix={stat.prefix}
                    suffix={stat.suffix}
                  />
                </p>
                <p className="text-gray-400 text-body-sm mt-2">{stat.label}</p>
              </div>
            </AnimateOnScroll>
          ))}
        </div>

        {/* Awards */}
        <div>
          <h3 className="text-center text-white font-heading text-h3-mobile md:text-h3 mb-8">
            Awards &amp; Recognition
          </h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {AWARDS.map((award, i) => (
              <AnimateOnScroll key={award.title + award.year} delay={i * 0.1}>
                <div className="bg-white/5 border border-white/10 rounded-xl p-6 text-center hover:bg-white/10 transition-colors">
                  <Trophy className="w-8 h-8 text-gold mx-auto mb-3" />
                  <p className="text-gold font-medium text-body-sm mb-1">
                    {award.year}
                  </p>
                  <p className="text-white font-heading font-semibold text-body-sm mb-1">
                    {award.title}
                  </p>
                  <p className="text-gray-500 text-body-sm">{award.organization}</p>
                </div>
              </AnimateOnScroll>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
