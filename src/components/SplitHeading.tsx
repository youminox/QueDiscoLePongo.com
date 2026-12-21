export default function SplitHeading({
  text,
  accent,
  className = "",
  as: Tag = "h2",
}: {
  text: string;
  accent?: { text: string; className?: string };
  className?: string;
  as?: "h1" | "h2" | "h3";
}) {
  return (
    <Tag className={className} data-reveal>
      {text}{" "}
      {accent && <span className={accent.className || "text-[#0284c7]"}>{accent.text}</span>}
    </Tag>
  );
}
