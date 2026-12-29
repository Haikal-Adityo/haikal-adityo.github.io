import styles from "./ProjectCount.module.css";

const DIGIT = 102;
const HEIGHT = 150;
const PAD = 22;

/** The number of projects as a selected piece of type, with its outline pulled away. */
export function ProjectCount({ count }: { count: number }) {
  const digits = String(count);
  const width = digits.length * DIGIT;
  const corners = [
    [0, 0],
    [width + PAD * 2, 0],
    [0, HEIGHT + PAD * 2],
    [width + PAD * 2, HEIGHT + PAD * 2],
  ];
  const text = { x: PAD, y: PAD + HEIGHT, textLength: width, lengthAdjust: "spacing" as const };

  return (
    <svg
      className={styles.count}
      viewBox={`-8 -8 ${width + PAD * 2 + 16} ${HEIGHT + PAD * 2 + 16}`}
      aria-hidden="true"
    >
      <text className={styles.solid} {...text}>
        {digits}
      </text>
      <text className={styles.outline} {...text}>
        {digits}
      </text>
      <rect className={styles.frame} width={width + PAD * 2} height={HEIGHT + PAD * 2} />
      {corners.map(([x, y]) => (
        <rect key={`${x} ${y}`} className={styles.corner} x={x - 7} y={y - 7} width="14" height="14" />
      ))}
    </svg>
  );
}
