import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  light?: boolean;
  centered?: boolean;
}

export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  light = false,
  centered = true,
}: SectionHeadingProps) {
  return (
    <div className={cn("mb-12 md:mb-16", centered && "text-center")}>
      {eyebrow && (
        <p className="text-eyebrow text-gold uppercase tracking-widest mb-3">
          {eyebrow}
        </p>
      )}
      <h2
        className={cn(
          "text-h2-mobile md:text-h2",
          light ? "text-white" : "text-navy"
        )}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={cn(
            "mt-4 text-body-lg font-light max-w-2xl",
            centered && "mx-auto",
            light ? "text-gray-300" : "text-slate"
          )}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
