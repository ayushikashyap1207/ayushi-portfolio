import type { Project } from "../data";

function CoverArt({ variant }: { variant: number }) {
  switch (variant) {
    case 0:
      return (
        <g>
          <g stroke="#211C24" strokeOpacity="0.1">
            {[80, 130, 180, 230, 280].map((y) => (
              <line key={y} x1="40" y1={y} x2="560" y2={y} />
            ))}
          </g>
          {[70, 110, 78, 138, 112, 168].map((height, index) => (
            <rect
              key={index}
              x={78 + index * 58}
              y={276 - height}
              width="22"
              height={height}
              rx="6"
              fill="#A078D9"
              fillOpacity={0.18 + index * 0.035}
            />
          ))}
          <path
            d="M60 238C130 214 172 248 236 190s105-42 158-72 104-32 146-52"
            stroke="#D77C57"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <circle cx="540" cy="66" r="6" fill="#78C9C4" />
          <circle cx="540" cy="66" r="16" stroke="#78C9C4" strokeOpacity="0.35" />
        </g>
      );
    case 1:
      return (
        <g>
          <g transform="translate(92 44) rotate(-5)">
            <rect
              width="176"
              height="236"
              rx="10"
              fill="#F5EFE5"
              fillOpacity="0.55"
              stroke="#211C24"
              strokeOpacity="0.2"
            />
            {[0, 1, 2, 3, 4, 5].map((line) => (
              <rect
                key={line}
                x="24"
                y={36 + line * 27}
                width={line % 3 === 1 ? 88 : 128}
                height="4"
                rx="2"
                fill="#211C24"
                fillOpacity="0.16"
              />
            ))}
            <rect x="18" y="160" width="140" height="2.5" fill="#78C9C4" />
          </g>
          <g stroke="#211C24" strokeOpacity="0.3">
            <path d="M412 90v120M380 210h64M412 112l-28 30M412 112l28 30" />
            <path d="M383 142a7 7 0 0 0 14 0M429 142a7 7 0 0 0 14 0" />
          </g>
          {Array.from({ length: 13 }).map((_, index) => {
            const height = 10 + Math.abs(Math.sin(index * 1.8)) * 46;
            return (
              <rect
                key={index}
                x={332 + index * 12}
                y={278 - height / 2}
                width="4"
                height={height}
                rx="2"
                fill="#A078D9"
                fillOpacity="0.45"
              />
            );
          })}
        </g>
      );
    case 2:
      return (
        <g>
          <path
            d="M232 280V128a68 68 0 0 1 136 0v152"
            stroke="#211C24"
            strokeOpacity="0.22"
            strokeWidth="2"
          />
          <rect
            x="270"
            y="146"
            width="60"
            height="42"
            rx="5"
            stroke="#A078D9"
            strokeWidth="2"
            fill="#A078D9"
            fillOpacity="0.1"
          />
          <path d="M300 188v28" stroke="#211C24" strokeOpacity="0.3" />
          {[0, 1, 2].map((index) => (
            <path
              key={index}
              d={`M${300 - 40 - index * 18} 240a${40 + index * 18} ${40 + index * 18} 0 0 1 ${(40 + index * 18) * 2} 0`}
              stroke="#78C9C4"
              strokeOpacity={0.45 - index * 0.1}
              strokeDasharray="3 8"
            />
          ))}
          {Array.from({ length: 19 }).map((_, index) => {
            const height = 8 + Math.abs(Math.sin(index * 2.1)) * 34;
            return (
              <rect
                key={index}
                x={310 + index * 9}
                y={230 - height / 2}
                width="3"
                height={height}
                rx="1.5"
                fill="#D77C57"
                fillOpacity="0.55"
              />
            );
          })}
          <circle cx="470" cy="80" r="5" fill="#78C9C4" />
        </g>
      );
    case 3: {
      const nodes = [
        [74, 92], [152, 152], [222, 84], [286, 132], [342, 66], [408, 158],
        [470, 104], [522, 206], [106, 234], [208, 222], [316, 238], [446, 276],
      ];
      const links = [
        [0, 1], [1, 2], [1, 3], [3, 4], [3, 5], [4, 6], [5, 6], [5, 8],
        [1, 8], [8, 9], [9, 10], [5, 10], [6, 10], [10, 11], [5, 11], [2, 3],
        [4, 5],
      ];

      return (
        <g>
          {links.map(([from, to]) => (
            <line
              key={`${from}-${to}`}
              x1={nodes[from][0]}
              y1={nodes[from][1]}
              x2={nodes[to][0]}
              y2={nodes[to][1]}
              stroke="#211C24"
              strokeOpacity="0.18"
            />
          ))}
          {nodes.map(([x, y], index) => (
            <circle
              key={`${x}-${y}`}
              cx={x}
              cy={y}
              r={index === 6 ? 7 : 3.5}
              fill={index === 6 ? "#D77C57" : "#A078D9"}
              fillOpacity={index === 6 ? 1 : 0.65}
            />
          ))}
          <circle cx="470" cy="104" r="22" stroke="#D77C57" strokeOpacity="0.45" strokeDasharray="3 5" />
          <circle cx="470" cy="104" r="38" stroke="#D77C57" strokeOpacity="0.16" />
        </g>
      );
    }
    case 4: {
      const joints: Record<string, [number, number]> = {
        head: [300, 58], neck: [300, 90],
        lsh: [260, 108], lel: [228, 150], lwr: [206, 192],
        rsh: [340, 108], rel: [372, 150], rwr: [394, 192],
        hip: [300, 174], lkn: [268, 228], rkn: [332, 228],
        lan: [252, 286], ran: [348, 286],
      };
      const bones: [string, string][] = [
        ["head", "neck"], ["neck", "lsh"], ["neck", "rsh"],
        ["lsh", "lel"], ["lel", "lwr"], ["rsh", "rel"], ["rel", "rwr"],
        ["neck", "hip"], ["hip", "lkn"], ["lkn", "lan"],
        ["hip", "rkn"], ["rkn", "ran"],
      ];

      return (
        <g>
          <circle cx="300" cy="170" r="150" stroke="#211C24" strokeOpacity="0.1" />
          <circle cx="300" cy="170" r="112" stroke="#78C9C4" strokeOpacity="0.22" strokeDasharray="3 8" />
          {bones.map(([from, to]) => (
            <line
              key={`${from}-${to}`}
              x1={joints[from][0]}
              y1={joints[from][1]}
              x2={joints[to][0]}
              y2={joints[to][1]}
              stroke="#211C24"
              strokeOpacity="0.35"
              strokeWidth="2"
            />
          ))}
          {Object.entries(joints).map(([joint, [x, y]]) => (
            <circle
              key={joint}
              cx={x}
              cy={y}
              r={joint === "head" ? 10 : 4.5}
              fill={joint === "head" ? "#A078D9" : "#D77C57"}
              fillOpacity={joint === "head" ? 0.55 : 0.9}
            />
          ))}
          <path d="M268 228a32 32 0 0 1 64 0" stroke="#78C9C4" strokeOpacity="0.55" strokeDasharray="3 4" />
          <path d="M348 286c38-12 70-34 94-66" stroke="#78C9C4" strokeOpacity="0.3" strokeDasharray="3 7" />
        </g>
      );
    }
    case 5:
      return (
        <g>
          <g stroke="#211C24" strokeOpacity="0.15">
            {[60, 92, 124, 156, 188, 220, 252].map((y) => (
              <line key={y} x1="50" y1={y} x2="550" y2={y} />
            ))}
            {[90, 150, 210, 270, 330, 390, 450, 510].map((x) => (
              <line key={x} x1={x} y1="40" x2={x} y2="300" />
            ))}
          </g>
          <g stroke="#D77C57" fill="none">
            <ellipse cx="300" cy="170" rx="92" ry="56" strokeOpacity="0.55" />
            <ellipse cx="308" cy="166" rx="138" ry="86" strokeOpacity="0.3" />
            <ellipse cx="316" cy="172" rx="188" ry="118" strokeOpacity="0.16" />
          </g>
          <path
            d="M180 140c28-16 44 22 76 6s40-30 74-18 40 28 72 12"
            stroke="#A078D9"
            strokeOpacity="0.5"
            strokeWidth="2"
          />
          <g stroke="#78C9C4" strokeOpacity="0.7">
            <path d="M160 108H126V74M440 108h34V74M160 232h-34v34M440 232h34v34" />
          </g>
          <circle cx="300" cy="170" r="5" fill="#78C9C4" />
        </g>
      );
    default:
      return (
        <g>
          <circle cx="190" cy="150" r="80" fill="#A078D9" fillOpacity="0.16" />
          <circle cx="390" cy="200" r="110" fill="#D77C57" fillOpacity="0.12" />
          <path d="M80 260 300 70l220 190" stroke="#211C24" strokeOpacity="0.25" strokeWidth="2" />
          <circle cx="300" cy="70" r="7" fill="#78C9C4" />
        </g>
      );
  }
}

export default function ProjectCover({ project }: { project: Project }) {
  const variant = (Number(project.number) - 1) % 6;

  return (
    <div className="relative h-[230px] overflow-hidden rounded-t-[22px] bg-[#EDE4D6]">
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-60 [background-image:radial-gradient(rgb(var(--ink)/0.14)_0.6px,transparent_0.6px)] [background-size:18px_18px]"
      />
      <svg
        aria-hidden="true"
        viewBox="0 0 600 340"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 h-full w-full"
      >
        <CoverArt variant={variant} />
      </svg>
      <span
        aria-hidden="true"
        className="absolute right-5 top-4 font-serif text-[3.6rem] leading-none text-[#211C24]/[0.08]"
      >
        {project.number}
      </span>
      <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#F5EFE5]/80 to-transparent" />
    </div>
  );
}
