"use client";

import SectionHeading from "@/components/ui/SectionHeading";
import ServiceCard from "@/components/ui/ServiceCard";
import { SERVICES } from "@/lib/constants";

export default function Services() {
  return (
    <section id="services" className="section-padding bg-cream">
      <div className="container-max">
        <SectionHeading
          eyebrow="Services"
          title="Comprehensive Mortgage Solutions"
          subtitle="From residential purchases to commercial financing and advisor partnerships, I offer strategic solutions across every mortgage need."
        />
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.map((service, i) => (
            <ServiceCard key={service.title} {...service} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
