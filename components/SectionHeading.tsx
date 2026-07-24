import ScrollReveal from "./ScrollReveal";

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
}: {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
}) {
  return (
    <ScrollReveal className={align === "center" ? "text-center max-w-2xl mx-auto" : "max-w-2xl"}>
      <p className="eyebrow mb-3">{eyebrow}</p>
      <h2 className="text-3xl md:text-[2.75rem] font-semibold tracking-tight text-ink leading-[1.1]">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-[15px] md:text-base text-steel leading-relaxed">{description}</p>
      )}
    </ScrollReveal>
  );
}
