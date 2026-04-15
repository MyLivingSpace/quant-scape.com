import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  label?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
};

export default function SectionHeading({
  label,
  title,
  description,
  align = "center",
  className,
}: SectionHeadingProps) {
  return (
    <div className={cn("mb-16", align === "center" && "text-center", className)}>
      {label && (
        <span className="inline-block mb-4 text-xs font-semibold uppercase tracking-widest text-cyan-400 font-mono">
          {label}
        </span>
      )}
      <h2 className={cn(
        "text-3xl font-bold tracking-tight text-gray-100 sm:text-4xl",
        align === "center" && "mx-auto max-w-3xl"
      )}>
        {title}
      </h2>
      {description && (
        <p className={cn(
          "mt-4 text-base text-gray-400 leading-relaxed sm:text-lg",
          align === "center" && "mx-auto max-w-2xl"
        )}>
          {description}
        </p>
      )}
    </div>
  );
}
