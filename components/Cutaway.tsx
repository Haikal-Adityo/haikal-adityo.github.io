import Image from "next/image";
import { cutaway } from "@/data/profile";
import styles from "./Cutaway.module.css";
import { CutawayStage } from "./CutawayStage";
import { Title } from "./Title";

/* The four sheets are drawings. The path, fields and readings are made up. */

/** Left, top, width and height in percent, then the colour. */
const boxes: [number, number, number, number, string][] = [
  [0, 0, 7.4, 100, "#ee5d2e"],
  [7.4, 0, 92.6, 12.4, "#ffd9c9"],
  [10.3, 16.2, 37.7, 80, "#ff9a73"],
  [50.1, 16.2, 47.1, 80, "#ff9a73"],
  [1.7, 3.1, 4, 6.7, "#fff"],
  [1.7, 12.4, 4, 6.7, "#fff"],
  [1.7, 21.7, 4, 6.7, "#fff"],
  [10.9, 20.2, 36.5, 13.3, "#fff"],
  [10.9, 35.9, 36.5, 8.3, "#fff"],
  [10.9, 45.2, 36.5, 8.3, "#fff"],
  [10.9, 54.6, 36.5, 8.3, "#fff"],
  [10.9, 63.9, 36.5, 8.3, "#fff"],
  [52.1, 24, 43.1, 61, "#fff"],
];

const fields = [
  ["bit_depth", "1779.9"],
  ["block_position", "31.0"],
  ["weight_on_bit", "18.2"],
  ["penetration", "24.6"],
  ["mud_flow", "582"],
];

const readings = Array.from({ length: 9 }, (_, i) => [
  `10:4${i}`,
  (1779.9 - (8 - i) * 0.4).toFixed(1),
  (18.2 - ((8 - i) % 3) * 0.4).toFixed(1),
  (24.6 - (8 - i) * 0.3).toFixed(1),
]);

export function Cutaway() {
  return (
    <CutawayStage>
      <div className={styles.pin}>
        <Title className={styles.title} id="cutaway-title" text={cutaway.title} bends={false} />
        <div className={styles.split}>
          <ol className={styles.layers}>
            {cutaway.layers.map((layer) => (
              <li key={layer.name}>
                <b>{layer.name}</b> {layer.text}
              </li>
            ))}
          </ol>

          <div className={styles.scene} aria-hidden="true">
            <div className={styles.camera}>
              <div className={`${styles.sheet} ${styles.data}`}>
                <table>
                  <thead>
                    <tr>
                      {["time", "depth", "weight", "rate"].map((name) => (
                        <th key={name}>{name}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {readings.map((row) => (
                      <tr key={row[0]}>
                        {row.map((value, i) => (
                          <td key={i}>{value}</td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className={`${styles.sheet} ${styles.api}`}>
                <pre>
                  GET <span className={styles.path}>/wells/A-07/live</span>
                  {"\n\n{\n"}
                  {fields.map(([key, value], i) => (
                    <span key={key}>
                      {"  "}
                      <span className={styles.key}>&quot;{key}&quot;</span>: {value}
                      {i < fields.length - 1 ? ",\n" : "\n"}
                    </span>
                  ))}
                  {"}"}
                </pre>
              </div>
              <div className={`${styles.sheet} ${styles.layout}`}>
                {boxes.map(([left, top, width, height, background], i) => (
                  <i
                    key={i}
                    style={{
                      left: `${left}%`,
                      top: `${top}%`,
                      width: `${width}%`,
                      height: `${height}%`,
                      background,
                    }}
                  />
                ))}
              </div>
              <div className={`${styles.sheet} ${styles.screen}`}>
                <Image src="/cutaway/drill-monitoring.webp" alt="" width={1400} height={840} />
              </div>
            </div>
          </div>
        </div>
        <small className={styles.note}>{cutaway.note}</small>
      </div>
    </CutawayStage>
  );
}
