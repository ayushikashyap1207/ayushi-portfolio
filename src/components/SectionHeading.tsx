import type { ReactNode } from "react";

type SectionHeadingProps = {
  index: string;
  label: string;
  title: ReactNode;
  intro?: ReactNode;
  note?: string;
  dark?: boolean;
  align?: "left" | "center";
  className?: string;
};

export default function SectionHeading({
  index,
  label,
  title,
  intro,
  note,
  dark = false,
  align = "left",
  className = "",
}: SectionHeadingProps) {
  const isCenter = align === "center";

  return (
    <div
      className={`${isCenter ? "mx-auto max-w-3xl text-center" : "max-w-4xl"} ${className}`}
    >
      <div className={`eyebrow ${isCenter ? "justify-center" : ""}`}>
        <span className={dark ? "text-teal" : "text-lavender"}>{index}</span>
        <span>{label}</span>
      </div>

      <h2
        className={`display mt-5 text-[clamp(2.7rem,6vw,5.4rem)] ${
          dark ? "text-cream" : "text-ink"
        }`}
      >
        {title}
      </h2>

      {note ? (
        <p
          className={`hand mt-4 text-[1.55rem] leading-none ${
            dark ? "text-cream/55" : "text-ink-soft/80"
          } ${isCenter ? "" : "-rotate-1"}`}
        >
          {note}
        </p>
      ) : null}

      {intro ? (
        <p
          className={`mt-6 max-w-2xl text-[1.02rem] leading-[1.8] ${
            dark ? "text-cream/60" : "text-ink-soft"
          } ${isCenter ? "mx-auto" : ""}`}
        >
          {intro}
        </p>
      ) : null}
    </div>
  );
}
