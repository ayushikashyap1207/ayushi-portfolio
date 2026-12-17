import type { Project } from "../data";

function CoverArt({ variant }: { variant: number }) {
  switch (variant) {
    case 0:
      return (
        <g>
          <g stroke="#111111" strokeOpacity="0.1">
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
              fill="#E4580B"
              fillOpacity={0.18 + index * 0.035}
            />
          ))}
          <path
            d="M60 238C130 214 172 248 236 190s105-42 158-72 104-32 146-52"
            stroke="#B53D08"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <circle cx="540" cy="66" r="6" fill="#6B7280" />
          <circle cx="540" cy="66" r="16" stroke="#6B7280" strokeOpacity="0.35" />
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
              fill="#F2F0ED"
              fillOpacity="0.55"
              stroke="#111111"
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
                fill="#111111"
                fillOpacity="0.16"
              />
            ))}
            <rect x="18" y="160" width="140" height="2.5" fill="#6B7280" />
          </g>
          <g stroke="#111111" strokeOpacity="0.3">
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
                fill="#E4580B"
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
            stroke="#111111"
            strokeOpacity="0.22"
            strokeWidth="2"
          />
          <rect
            x="270"
            y="146"
            width="60"
            height="42"
            rx="5"
            stroke="#E4580B"
            strokeWidth="2"
            fill="#E4580B"
            fillOpacity="0.1"
          />
          <path d="M300 188v28" stroke="#111111" strokeOpacity="0.3" />
          {[0, 1, 2].map((index) => (
            <path
              key={index}
              d={`M${300 - 40 - index * 18} 240a${40 + index * 18} ${40 + index * 18} 0 0 1 ${(40 + index * 18) * 2} 0`}
              stroke="#6B7280"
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
                fill="#B53D08"
                fillOpacity="0.55"
              />
            );
          })}
          <circle cx="470" cy="80" r="5" fill="#6B7280" />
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
              stroke="#111111"
              strokeOpacity="0.18"
            />
          ))}
          {nodes.map(([x, y], index) => (
            <circle
              key={`${x}-${y}`}
              cx={x}
              cy={y}
              r={index === 6 ? 7 : 3.5}
              fill={index === 6 ? "#B53D08" : "#E4580B"}
              fillOpacity={index === 6 ? 1 : 0.65}
            />
          ))}
          <circle cx="470" cy="104" r="22" stroke="#B53D08" strokeOpacity="0.45" strokeDasharray="3 5" />
          <circle cx="470" cy="104" r="38" stroke="#B53D08" strokeOpacity="0.16" />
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
          <circle cx="300" cy="170" r="150" stroke="#111111" strokeOpacity="0.1" />
          <circle cx="300" cy="170" r="112" stroke="#6B7280" strokeOpacity="0.22" strokeDasharray="3 8" />
          {bones.map(([from, to]) => (
            <line
              key={`${from}-${to}`}
              x1={joints[from][0]}
              y1={joints[from][1]}
              x2={joints[to][0]}
              y2={joints[to][1]}
              stroke="#111111"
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
              fill={joint === "head" ? "#E4580B" : "#B53D08"}
              fillOpacity={joint === "head" ? 0.55 : 0.9}
            />
          ))}
          <path d="M268 228a32 32 0 0 1 64 0" stroke="#6B7280" strokeOpacity="0.55" strokeDasharray="3 4" />
          <path d="M348 286c38-12 70-34 94-66" stroke="#6B7280" strokeOpacity="0.3" strokeDasharray="3 7" />
        </g>
      );
    }
    case 5:
      return (
        <g>
          <g stroke="#111111" strokeOpacity="0.15">
            {[60, 92, 124, 156, 188, 220, 252].map((y) => (
              <line key={y} x1="50" y1={y} x2="550" y2={y} />
            ))}
            {[90, 150, 210, 270, 330, 390, 450, 510].map((x) => (
              <line key={x} x1={x} y1="40" x2={x} y2="300" />
            ))}
          </g>
          <g stroke="#B53D08" fill="none">
            <ellipse cx="300" cy="170" rx="92" ry="56" strokeOpacity="0.55" />
            <ellipse cx="308" cy="166" rx="138" ry="86" strokeOpacity="0.3" />
            <ellipse cx="316" cy="172" rx="188" ry="118" strokeOpacity="0.16" />
          </g>
          <path
            d="M180 140c28-16 44 22 76 6s40-30 74-18 40 28 72 12"
            stroke="#E4580B"
            strokeOpacity="0.5"
            strokeWidth="2"
          />
          <g stroke="#6B7280" strokeOpacity="0.7">
            <path d="M160 108H126V74M440 108h34V74M160 232h-34v34M440 232h34v34" />
          </g>
          <circle cx="300" cy="170" r="5" fill="#6B7280" />
        </g>
      );
    case 6:
      return (
        <g>
          <path
            d="M72 252C142 184 208 258 276 192s128-84 252-38"
            stroke="#B53D08"
            strokeOpacity="0.4"
            strokeWidth="2.2"
            strokeDasharray="4 8"
          />
          <circle cx="92" cy="236" r="28" fill="#E4580B" fillOpacity="0.12" stroke="#111111" strokeOpacity="0.18" />
          <circle cx="92" cy="224" r="8" fill="#E4580B" fillOpacity="0.6" />
          <path d="M74 250c4-12 32-12 36 0" stroke="#111111" strokeOpacity="0.25" strokeWidth="2" />
          <circle cx="520" cy="138" r="28" fill="#6B7280" fillOpacity="0.12" stroke="#111111" strokeOpacity="0.18" />
          <circle cx="520" cy="126" r="8" fill="#6B7280" fillOpacity="0.55" />
          <path d="M502 152c4-12 32-12 36 0" stroke="#111111" strokeOpacity="0.25" strokeWidth="2" />

          <g transform="translate(206 68) rotate(-5)">
            <rect width="188" height="136" rx="14" fill="#F2F0ED" fillOpacity="0.6" stroke="#111111" strokeOpacity="0.2" />
            <rect x="18" y="20" width="76" height="7" rx="3.5" fill="#111111" fillOpacity="0.16" />
            <rect x="18" y="40" width="132" height="5" rx="2.5" fill="#111111" fillOpacity="0.1" />
            <line x1="18" y1="66" x2="170" y2="66" stroke="#111111" strokeOpacity="0.12" strokeDasharray="3 6" />
            <circle cx="28" cy="96" r="8" fill="none" stroke="#E4580B" strokeWidth="2" />
            <circle cx="54" cy="96" r="8" fill="none" stroke="#E4580B" strokeWidth="2" />
            <rect x="18" y="116" width="64" height="5" rx="2.5" fill="#E4580B" fillOpacity="0.4" />
            <circle cx="162" cy="96" r="5" fill="#6B7280" />
          </g>

          <g transform="translate(412 182)">
            <path d="M42 0l38 15v34c0 26-17 45-38 55-21-10-38-29-38-55V15z" fill="#E4580B" fillOpacity="0.1" stroke="#B53D08" strokeWidth="2" />
            <path d="M27 43l11 11 19-23" fill="none" stroke="#E4580B" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          </g>

          <g stroke="#6B7280" strokeOpacity="0.5">
            <path d="M80 90h38M80 104h24" />
            <circle cx="240" cy="262" r="4" fill="#6B7280" />
          </g>
        </g>
      );
    case 7:
      return (
        <g>
          {Array.from({ length: 25 }).map((_, index) => {
            const height = 14 + Math.abs(Math.sin(index * 1.45)) * 74;
            return (
              <rect
                key={index}
                x={58 + index * 9}
                y={190 - height / 2}
                width="4"
                height={height}
                rx="2"
                fill={index % 6 === 0 ? "#E4580B" : "#B53D08"}
                fillOpacity={index % 6 === 0 ? 0.7 : 0.35}
              />
            );
          })}
          <g stroke="#111111" strokeOpacity="0.15">
            <line x1="52" y1="190" x2="292" y2="190" />
            {[60, 100, 140, 180, 220, 260].map((x) => (
              <line key={x} x1={x} y1="180" x2={x} y2="200" />
            ))}
          </g>
          <g>
            <circle cx="112" cy="88" r="4" fill="#6B7280" />
            <circle cx="176" cy="110" r="4" fill="#E4580B" fillOpacity="0.7" />
            <circle cx="242" cy="78" r="4" fill="#E4580B" fillOpacity="0.7" />
            <path d="M112 92v30M176 114v20M242 82v24" stroke="#111111" strokeOpacity="0.18" />
          </g>
          <g transform="translate(364 70)">
            <path d="M72 0l60 23v52c0 45-29 78-60 95-31-17-60-50-60-95V23z" fill="#E4580B" fillOpacity="0.08" stroke="#111111" strokeOpacity="0.22" strokeWidth="2" />
            <path d="M44 76l20 20 38-46" fill="none" stroke="#E4580B" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="72" cy="38" r="5" fill="#6B7280" />
          </g>
          <g stroke="#B53D08" strokeOpacity="0.45">
            <rect x="344" y="268" width="22" height="22" rx="5" fill="#E4580B" fillOpacity="0.12" />
            <path d="M366 279h18" />
            <rect x="384" y="268" width="22" height="22" rx="5" fill="#E4580B" fillOpacity="0.12" />
            <path d="M406 279h18" />
            <rect x="424" y="268" width="22" height="22" rx="5" fill="#E4580B" fillOpacity="0.12" />
            <path d="M446 279h18" />
            <rect x="464" y="268" width="22" height="22" rx="5" fill="#E4580B" fillOpacity="0.12" />
          </g>
        </g>
      );
    default:
      return (
        <g>
          <circle cx="190" cy="150" r="80" fill="#E4580B" fillOpacity="0.16" />
          <circle cx="390" cy="200" r="110" fill="#B53D08" fillOpacity="0.12" />
          <path d="M80 260 300 70l220 190" stroke="#111111" strokeOpacity="0.25" strokeWidth="2" />
          <circle cx="300" cy="70" r="7" fill="#6B7280" />
        </g>
      );
  }
}

export default function ProjectCover({ project }: { project: Project }) {
  const variant = (project.cover ?? Number(project.number) - 1) % 8;

  return (
    <div className="relative h-[230px] overflow-hidden rounded-t-[22px] bg-[#E5E2DD]">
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
        className="absolute right-5 top-4 font-serif text-[3.6rem] leading-none text-[#111111]/[0.08]"
      >
        {project.number}
      </span>
      <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#F2F0ED]/80 to-transparent" />
    </div>
  );
}
