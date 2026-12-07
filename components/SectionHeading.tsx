type SectionHeadingProps = { eyebrow: string; title: string; description?: string; align?: "left" | "center" };

export default function SectionHeading({ eyebrow, title, description, align = "left" }: SectionHeadingProps) {
  return <div className={`section-heading ${align === "center" ? "text-center" : ""}`}>
    <p className="eyebrow">{eyebrow}</p><h2>{title}</h2>{description && <p className="section-description">{description}</p>}
  </div>;
}