import React, { useId } from "react";

const palettes = [
  { background: "#d94623", ink: "#f5eddc", accent: "#efb51d", dark: "#141714" },
  { background: "#efb51d", ink: "#141714", accent: "#d94623", dark: "#f5eddc" },
  { background: "#141714", ink: "#f5eddc", accent: "#efb51d", dark: "#d94623" },
  { background: "#e8dfcb", ink: "#141714", accent: "#d94623", dark: "#efb51d" },
];

function Artwork({ motif, ink, accent, dark, background }) {
  const line = {
    stroke: ink,
    strokeWidth: 5,
    fill: "none",
    strokeLinecap: "round",
    strokeLinejoin: "round",
  };
  switch (motif) {
    case "library":
      return (
        <g transform="translate(145 280) rotate(-7 150 100)">
          <path
            d="m15 60 145-55 145 55-145 60Z"
            fill={dark}
            stroke={ink}
            strokeWidth="4"
          />
          <path d="m15 95 145 60 145-60M15 130l145 60 145-60" {...line} />
          <path
            d="m160 20 10 24 27 3-21 18 6 26-22-14-24 14 6-26-20-18 27-3Z"
            fill={accent}
          />
          <path d="M160 120v70" {...line} />
        </g>
      );
    case "network":
      return (
        <g transform="translate(105 270)">
          <path
            d="M50 60 190 115 330 40M190 115l100 110M190 115 45 225"
            {...line}
          />
          {[
            [50, 60, ink],
            [190, 115, accent],
            [330, 40, dark],
            [290, 225, ink],
            [45, 225, accent],
          ].map(([cx, cy, fill], i) => (
            <circle
              key={i}
              cx={cx}
              cy={cy}
              r={i === 1 ? 44 : 27}
              fill={fill}
              stroke={ink}
              strokeWidth="3"
            />
          ))}
          <path
            d="m175 115 10 10 24-25"
            stroke={background}
            strokeWidth="6"
            fill="none"
          />
        </g>
      );
    case "car":
      return (
        <g transform="translate(66 310) rotate(-6 230 100)">
          <path
            d="M20 130v-40l65-15 53-65h161l61 65 70 20v55H20Z"
            fill={accent}
            stroke={ink}
            strokeWidth="5"
          />
          <path
            d="m112 74 36-46h138l43 46Z"
            fill={background}
            stroke={ink}
            strokeWidth="4"
          />
          <path d="M216 29v45M355 107h35M43 107h28" {...line} />
          <circle cx="105" cy="145" r="37" fill={ink} />
          <circle cx="336" cy="145" r="37" fill={ink} />
          <circle cx="105" cy="145" r="14" fill={background} />
          <circle cx="336" cy="145" r="14" fill={background} />
          <path d="M80 202h270M405 28h50M425 48h35" {...line} />
        </g>
      );
    case "career":
      return (
        <g transform="translate(110 292)">
          <path d="M0 210h87v-58h87V94h87V36h100" {...line} />
          <path
            d="M50 125 225 0h-70M225 0v70"
            stroke={accent}
            strokeWidth="17"
            fill="none"
            strokeLinejoin="round"
          />
          <circle cx="332" cy="142" r="62" fill={accent} />
          <path d="M300 142h63m-31-32v64" stroke={background} strokeWidth="8" />
        </g>
      );
    case "textile":
      return (
        <g transform="translate(98 280) rotate(-8 200 100)">
          {[0, 1, 2, 3, 4, 5, 6].map((i) => (
            <g key={i}>
              <path
                d={`M${i * 57} 0v220`}
                stroke={i % 2 ? accent : ink}
                strokeWidth="23"
              />
              <path
                d={`M0 ${i * 35}h350`}
                stroke={i % 2 ? ink : accent}
                strokeWidth="13"
                opacity=".8"
              />
            </g>
          ))}
          <path d="m325-12 30 24 30-24M325 230l30-24 30 24" {...line} />
        </g>
      );
    case "ticket":
      return (
        <g transform="translate(90 300) rotate(-12 210 90)">
          <path
            d="M0 0h405v53a28 28 0 0 0 0 56v55H0v-55a28 28 0 0 0 0-56Z"
            fill={accent}
            stroke={ink}
            strokeWidth="4"
          />
          <path
            d="M290 0v164"
            stroke={ink}
            strokeWidth="4"
            strokeDasharray="9 9"
          />
          <text
            x="28"
            y="112"
            fontFamily="'Barlow Condensed', Impact, sans-serif"
            fontSize="94"
            fontWeight="800"
            fill={background}
          >
            ADMIT 01
          </text>
          <path
            d="m332 37 12 27 28 3-21 18 6 28-25-15-24 15 6-28-21-18 28-3Z"
            fill={ink}
          />
        </g>
      );
    case "student":
      return (
        <g transform="translate(105 280)">
          <rect
            x="0"
            y="15"
            width="365"
            height="215"
            rx="9"
            fill={accent}
            stroke={ink}
            strokeWidth="4"
            transform="rotate(-6 180 120)"
          />
          <circle cx="94" cy="101" r="32" fill={background} />
          <path d="M44 185c0-64 100-64 100 0" fill={background} />
          <path
            d="M190 73h117M190 106h84M190 169h117M190 194h65"
            stroke={ink}
            strokeWidth="7"
          />
          <path d="m288-4 60-24 60 24-60 24Z" fill={ink} />
          <path d="M404-4v45" {...line} />
        </g>
      );
    case "globe":
      return (
        <g transform="translate(145 276)">
          <circle
            cx="145"
            cy="116"
            r="113"
            fill={dark}
            stroke={ink}
            strokeWidth="4"
          />
          <ellipse cx="145" cy="116" rx="51" ry="113" {...line} />
          <path d="M33 116h224M49 60h190M49 173h190" {...line} />
          <path
            d="m12 193 270-171-13 75-43-37-65-20Z"
            fill={accent}
            stroke={ink}
            strokeWidth="4"
          />
          <path
            d="m-12 240 75-32"
            stroke={accent}
            strokeWidth="8"
            strokeDasharray="12 10"
          />
        </g>
      );
    case "creative":
      return (
        <g transform="translate(95 280)">
          <rect
            x="0"
            y="25"
            width="146"
            height="180"
            fill={accent}
            transform="rotate(-8 70 110)"
          />
          <circle cx="226" cy="88" r="85" fill={ink} />
          <path
            d="m190 221 150-150 41 41-150 150-57 15Z"
            fill={dark}
            stroke={ink}
            strokeWidth="4"
          />
          <path d="m195 215 40 40M340 71l40 40" {...line} />
          <path
            d="m40 72 63 68m0-68-63 68"
            stroke={background}
            strokeWidth="9"
          />
        </g>
      );
    case "megaphone":
      return (
        <g transform="translate(120 295) rotate(-9 150 100)">
          <path
            d="m15 70 230-65v187L15 130Z"
            fill={accent}
            stroke={ink}
            strokeWidth="5"
          />
          <path
            d="m55 140 25 83h62l-25-65"
            fill={dark}
            stroke={ink}
            strokeWidth="4"
          />
          <rect x="0" y="65" width="62" height="73" rx="8" fill={ink} />
          <path d="m285 45 55-33m-53 91h66m-69 54 56 32" {...line} />
        </g>
      );
    case "community":
      return (
        <g transform="translate(107 285)">
          {[
            [70, 65],
            [290, 65],
            [180, 135],
          ].map(([x, y], i) => (
            <g key={i}>
              <circle cx={x} cy={y} r="36" fill={i === 2 ? accent : ink} />
              <path
                d={`M${x - 60} ${y + 108}v-20c0-65 120-65 120 0v20Z`}
                fill={i === 2 ? accent : ink}
                stroke={background}
                strokeWidth="5"
              />
            </g>
          ))}
          <path d="M75 9Q180-62 286 9" {...line} />
          <path
            d="m174-24 8 17 18 2-14 12 4 18-16-9-16 9 4-18-14-12 18-2Z"
            fill={accent}
          />
        </g>
      );
    default:
      return null;
  }
}

export default function ProjectCover({ project }) {
  const id = useId().replace(/:/g, "");
  const { lines, label, caption, motif, palette = 0 } = project.cover;
  const colors = palettes[palette];
  return (
    <svg
      className="project-cover"
      aria-hidden="true"
      viewBox="0 0 600 560"
      role="img"
      aria-labelledby={`${id}-title`}
    >
      <title id={`${id}-title`}>
        {project.title} — {label}, illustrated project cover
      </title>
      <defs>
        <pattern
          id={`${id}-dots`}
          width="15"
          height="15"
          patternUnits="userSpaceOnUse"
        >
          <circle cx="3" cy="3" r="2" fill={colors.ink} />
        </pattern>
      </defs>
      <rect width="600" height="560" fill={colors.background} />
      <path
        d="M25 74h550M25 520h550"
        stroke={colors.ink}
        strokeWidth="1"
        opacity=".4"
      />
      <text
        x="30"
        y="48"
        fill={colors.ink}
        fontFamily="'DM Sans', sans-serif"
        fontSize="12"
        fontWeight="700"
        letterSpacing="2"
      >
        {label.toUpperCase()}
      </text>
      <text
        x="572"
        y="49"
        textAnchor="end"
        fill={colors.ink}
        fontFamily="sans-serif"
        fontSize="28"
      >
        ↗
      </text>
      <g
        className="cover-type"
        fill={colors.ink}
        fontFamily="'Barlow Condensed', Impact, sans-serif"
        fontWeight="800"
        fontSize="100"
        letterSpacing="-2"
      >
        {lines.map((line, i) => (
          <text key={line} x="30" y={173 + i * 86}>
            {line}
          </text>
        ))}
      </g>
      <g className="cover-art">
        <Artwork motif={motif} {...colors} />
      </g>
      <rect
        x="515"
        y="300"
        width="58"
        height="78"
        fill={`url(#${id}-dots)`}
        opacity=".6"
      />
      <text
        x="30"
        y="544"
        fill={colors.ink}
        fontFamily="'DM Sans', sans-serif"
        fontSize="11"
        fontWeight="700"
        letterSpacing="1.6"
      >
        {caption.toUpperCase()}
      </text>
      <circle cx="565" cy="540" r="5" fill={colors.accent} />
    </svg>
  );
}
