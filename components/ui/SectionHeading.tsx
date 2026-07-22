type Props = {
  eyebrow: string;
  title: string;
  lead?: string;
  align?: "left" | "center";
};

export default function SectionHeading({ eyebrow, title, lead, align = "left" }: Props) {
  return (
    <div className={align === "center" ? "text-center mx-auto" : ""} style={align === "center" ? { maxWidth: 720 } : undefined}>
      <span className="eyebrow">{eyebrow}</span>
      <h2 className="section-title">{title}</h2>
      {lead && <p className={`section-lead ${align === "center" ? "mx-auto" : ""}`}>{lead}</p>}
    </div>
  );
}
