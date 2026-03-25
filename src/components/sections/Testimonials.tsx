"use client";

import SectionHeading from "@/components/ui/SectionHeading";
import TestimonialCard from "@/components/ui/TestimonialCard";
import { TESTIMONIALS } from "@/lib/constants";

export default function Testimonials() {
  return (
    <section className="section-padding bg-cream">
      <div className="container-max">
        <SectionHeading
          eyebrow="Testimonials"
          title="What Clients & Partners Say"
          subtitle="Building lasting relationships through exceptional results and genuine partnership."
        />
        <div className="grid md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((testimonial, i) => (
            <TestimonialCard key={testimonial.name} {...testimonial} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
