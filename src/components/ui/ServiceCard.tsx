import {
  Home,
  Building2,
  Shield,
  RefreshCw,
  FileCheck,
  Handshake,
  type LucideIcon,
} from "lucide-react";
import AnimateOnScroll from "./AnimateOnScroll";

const iconMap: Record<string, LucideIcon> = {
  Home,
  Building2,
  Shield,
  RefreshCw,
  FileCheck,
  Handshake,
};

interface ServiceCardProps {
  icon: string;
  title: string;
  description: string;
  index: number;
}

export default function ServiceCard({
  icon,
  title,
  description,
  index,
}: ServiceCardProps) {
  const Icon = iconMap[icon] || Home;

  return (
    <AnimateOnScroll delay={index * 0.1}>
      <div className="group bg-white rounded-xl p-8 shadow-sm border border-gray-200 hover:shadow-md hover:-translate-y-1 hover:border-gold/20 transition-all duration-300">
        <div className="w-14 h-14 bg-gold/10 rounded-lg flex items-center justify-center mb-5 group-hover:bg-gold/20 transition-colors">
          <Icon className="w-7 h-7 text-gold" />
        </div>
        <h3 className="text-h3-mobile font-heading text-navy mb-3">
          {title}
        </h3>
        <p className="text-slate leading-relaxed">{description}</p>
      </div>
    </AnimateOnScroll>
  );
}
