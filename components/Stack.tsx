import { stackNote } from "@/data/profile";
import { projectCount, stack } from "@/data/stack";
import styles from "./Stack.module.css";
import { layerColour, StackLayers } from "./StackLayers";
import { Title } from "./Title";

export function Stack() {
  return (
    <section className={styles.stack}>
      <StackLayers names={stack.map(({ group }) => group)} />
      <div className={styles.main}>
        <div className={styles.head}>
          <Title text="Stack" />
          <p>{stackNote}</p>
        </div>
        <dl>
          {stack.map(({ group, tools }, i) => (
            <div key={group} className={styles.tile} style={{ background: layerColour(i) }}>
              <dt>{group}</dt>
              <dd>
                {tools.map((tool) => {
                  const count = projectCount(tool);
                  return (
                    <span
                      key={tool.name}
                      className={`${styles.tool} ${tool.usedIn ? styles.used : ""}`}
                      data-name={tool.name}
                      data-peek={tool.usedIn}
                    >
                      <span>{tool.name}</span>
                      {count > 1 && <sup>{count}</sup>}{" "}
                    </span>
                  );
                })}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
