import { Sparkle } from "./Doodles";

type StarFieldProps = {
  variant?: "light" | "dark";
};

const SPARKLES = [
  { top: "12%", left: "7%", size: 18, tone: "lavender", delay: "-0.4s" },
  { top: "24%", left: "78%", size: 12, tone: "terracotta", delay: "-2.1s" },
  { top: "58%", left: "14%", size: 10, tone: "teal", delay: "-3.2s" },
  { top: "71%", left: "89%", size: 16, tone: "lavender", delay: "-1.3s" },
  { top: "43%", left: "49%", size: 8, tone: "terracotta", delay: "-4.1s" },
  { top: "84%", left: "38%", size: 14, tone: "lavender", delay: "-2.6s" },
  { top: "17%", left: "61%", size: 9, tone: "teal", delay: "-1.8s" },
  { top: "52%", left: "92%", size: 12, tone: "terracotta", delay: "-3.6s" },
  { top: "7%", left: "33%", size: 10, tone: "lavender", delay: "-0.9s" },
  { top: "66%", left: "68%", size: 8, tone: "lavender", delay: "-2.3s" },
  { top: "37%", left: "23%", size: 7, tone: "teal", delay: "-1.5s" },
  { top: "88%", left: "72%", size: 12, tone: "terracotta", delay: "-3.9s" },
  { top: "20%", left: "91%", size: 9, tone: "lavender", delay: "-0.7s" },
  { top: "31%", left: "35%", size: 13, tone: "terracotta", delay: "-2.8s" },
  { top: "48%", left: "71%", size: 8, tone: "teal", delay: "-1.1s" },
  { top: "62%", left: "4%", size: 11, tone: "lavender", delay: "-3.4s" },
  { top: "76%", left: "56%", size: 9, tone: "terracotta", delay: "-0.3s" },
  { top: "93%", left: "19%", size: 15, tone: "lavender", delay: "-2.9s" },
  { top: "14%", left: "46%", size: 7, tone: "teal", delay: "-4.2s" },
  { top: "34%", left: "87%", size: 10, tone: "lavender", delay: "-1.9s" },
  { top: "57%", left: "30%", size: 8, tone: "terracotta", delay: "-2.4s" },
  { top: "79%", left: "95%", size: 12, tone: "lavender", delay: "-3.1s" },
  { top: "5%", left: "55%", size: 9, tone: "terracotta", delay: "-0.5s" },
  { top: "96%", left: "8%", size: 13, tone: "lavender", delay: "-3.7s" },
];

const toneClass = {
  lavender: "text-lavender",
  terracotta: "text-terracotta",
  teal: "text-teal",
} as const;

export default function StarField({ variant = "light" }: StarFieldProps) {
  return (
    <div
      aria-hidden="true"
      className={`starfield ${variant === "dark" ? "starfield-dark" : "starfield-light"}`}
    >
      <div className="starfield-dots" />
      {SPARKLES.map((star, index) => (
        <span
          key={index}
          className={`starfield-sparkle ${toneClass[star.tone as keyof typeof toneClass]}`}
          style={{
            top: star.top,
            left: star.left,
            width: star.size,
            height: star.size,
            animationDelay: star.delay,
          }}
        >
          <Sparkle className="h-full w-full" />
        </span>
      ))}
    </div>
  );
}
