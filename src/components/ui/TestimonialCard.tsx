import { Quote } from "lucide-react";
import AnimateOnScroll from "./AnimateOnScroll";

interface TestimonialCardProps {
  quote: string;
  name: string;
  role: string;
  index: number;
}

export default function TestimonialCard({
  quote,
  name,
  role,
  index,
}: TestimonialCardProps) {
  return (
    <AnimateOnScroll delay={index * 0.15}>
      <div className="bg-white rounded-xl p-8 shadow-sm border border-gray-200 hover:shadow-md hover:-translate-y-1 transition-all duration-300 h-full flex flex-col">
        <Quote className="w-8 h-8 text-gold/30 mb-4 flex-shrink-0" />
        <p className="text-slate leading-relaxed flex-grow italic">
          &ldquo;{quote}&rdquo;
        </p>
        <div className="mt-6 pt-4 border-t border-gray-100">
          <p className="font-heading font-semibold text-navy">{name}</p>
          <p className="text-body-sm text-slate">{role}</p>
        </div>
      </div>
    </AnimateOnScroll>
  );
}
