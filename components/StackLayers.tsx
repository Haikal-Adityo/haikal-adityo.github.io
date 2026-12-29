import type { ReactNode } from "react";
import styles from "./StackLayers.module.css";

const colours = [
  "var(--blue)",
  "#ededf0",
  "var(--green)",
  "var(--peach)",
  "var(--lilac)",
  "#ffd866",
];

/** Distance between two sheets, and the thickness of one. */
const GAP = 58;
const EDGE = 7;

export const layerColour = (index: number) => colours[index % colours.length];

/*
 * What is on each sheet, drawn flat on a square of 100 x 100 and then laid
 * down. The sheet above hides the part where x and y are both under 64.
 */
const drawings: ReactNode[] = [
  // Code in an editor.
  <>
    <rect className={styles.paper} x="10" y="10" width="80" height="72" rx="3" />
    <path d="M10 21H90M24 21V82" />
    <circle className={styles.ink} cx="15.5" cy="15.5" r="1.6" />
    <circle className={styles.ink} cx="21" cy="15.5" r="1.6" />
    <circle className={styles.ink} cx="26.5" cy="15.5" r="1.6" />
    <path
      className={styles.thick}
      d="M15 30h4M15 39h4M15 48h4M15 57h4M15 66h4M15 75h4M30 30h22M36 39h14M42 48h30M42 57h18M36 66h10M30 75h6"
    />
    <path className={styles.bright} d="M57 30h12M55 39h26M65 57h14M51 66h20" />
  </>,
  // A page made of components.
  <>
    <rect className={styles.paper} x="10" y="10" width="80" height="72" rx="3" />
    <path d="M10 22H90M30 22V82" />
    <path className={styles.thick} d="M68 16h5M77 16h7M15 60h9M15 67h7M15 74h9" />
    <rect className={styles.blue} x="56" y="28" width="28" height="22" rx="2" />
    <path d="M56 45l8-8 6 5 5-4 9 8" />
    <rect className={styles.dashed} x="36" y="56" width="21" height="20" rx="2" />
    <rect className={styles.dashed} x="63" y="56" width="21" height="20" rx="2" />
    <path className={styles.thick} d="M40 70h9M67 70h9" />
  </>,
  // A table, and one that belongs to it.
  <>
    <rect className={styles.paper} x="34" y="54" width="54" height="28" rx="2" />
    <path className={styles.ink} d="M34 54h54v7H34z" />
    <path d="M34 68h54M34 75h54M50 54v28M70 54v28" />
    <rect className={styles.paper} x="58" y="12" width="30" height="28" rx="2" />
    <path className={styles.ink} d="M58 12h30v7H58z" />
    <path d="M58 26h30M58 33h30M70 12v28" />
    <path className={styles.dashed} d="M79 40v14" />
    <circle className={styles.paper} cx="79" cy="40" r="1.8" />
    <circle className={styles.paper} cx="79" cy="54" r="1.8" />
    <rect className={styles.paper} x="10" y="60" width="16" height="22" rx="2" />
    <path d="M10 67h16M10 74h16" />
  </>,
  // Servers that talk to each other.
  <>
    <path className={styles.dashed} d="M72 38v18M26 70h28M72 26H56" />
    {[
      [58, 14],
      [54, 56],
      [10, 58],
    ].map(([x, y]) => (
      <g key={`${x} ${y}`}>
        <rect className={styles.paper} x={x} y={y} width="30" height="24" rx="2" />
        <path d={`M${x} ${y + 8}h30M${x} ${y + 16}h30`} />
        <path className={styles.thick} d={`M${x + 12} ${y + 4}h13M${x + 12} ${y + 12}h13M${x + 12} ${y + 20}h13`} />
        {[4, 12, 20].map((dy) => (
          <circle key={dy} className={styles.live} cx={x + 5} cy={y + dy} r="1.7" />
        ))}
      </g>
    ))}
  </>,
  // Branches on the right, a curve with its handles in front.
  <>
    <path d="M62 14v34M62 22c0 8 16 4 16 12v14" />
    <circle className={styles.ink} cx="62" cy="14" r="2.8" />
    <circle className={styles.paper} cx="62" cy="26" r="2.8" />
    <circle className={styles.paper} cx="78" cy="38" r="2.8" />
    <circle className={styles.ink} cx="62" cy="48" r="2.8" />
    <path className={styles.curve} d="M14 80C22 48 58 92 84 62" />
    <path className={styles.dashed} d="M14 80l9-22M84 62L66 82" />
    <path className={styles.paper} d="M11.5 77.5h5v5h-5zM81.5 59.5h5v5h-5z" />
    <circle className={styles.ink} cx="23" cy="58" r="2" />
    <circle className={styles.ink} cx="66" cy="82" r="2" />
  </>,
  // A chat: a question, an answer, and the next prompt.
  <>
    <path className={styles.ink} d="M66 12h22v14H70l-4 5z" />
    <path className={styles.paper} d="M60 36h28v18H60z" />
    <path className={styles.thick} d="M65 42h17M65 48h11" />
    <rect className={styles.paper} x="10" y="64" width="78" height="18" rx="4" />
    <path className={styles.thick} d="M17 73h24" />
    <path className={styles.bright} d="M46 69v8" />
    <circle className={styles.ink} cx="80" cy="73" r="5" />
  </>,
];

/** One sheet for each group, the first group on top. Stack.module.css moves the hovered one. */
export function StackLayers({ names }: { names: string[] }) {
  const bottom = 80 + GAP * (names.length - 1);
  return (
    <svg
      className={styles.layers}
      viewBox={`-182 -2 364 ${164 + EDGE + GAP * (names.length - 1)}`}
      aria-hidden="true"
    >
      <path className={styles.guide} d={`M0 0V${bottom + 80}M-180 80V${bottom}M180 80V${bottom}`} />
      {/* Drawn from the bottom up, so the first sheet covers the others. */}
      {names
        .map((name, i) => (
          <g key={name} data-layer={i} style={{ translate: `0 ${i * GAP}px` }}>
            <path
              d={`M-180 80L0 160L180 80V${80 + EDGE}L0 ${160 + EDGE}L-180 ${80 + EDGE}Z`}
              fill={layerColour(i)}
            />
            <path
              className={styles.shade}
              d={`M-180 80L0 160L180 80V${80 + EDGE}L0 ${160 + EDGE}L-180 ${80 + EDGE}Z`}
            />
            <path d="M0 0L180 80L0 160L-180 80Z" fill={layerColour(i)} />
            <g className={styles.flat} transform="matrix(1.8 .8 -1.8 .8 0 0)">
              {drawings[i % drawings.length]}
              <text x="10" y="94">
                {name}
              </text>
            </g>
          </g>
        ))
        .toReversed()}
    </svg>
  );
}
