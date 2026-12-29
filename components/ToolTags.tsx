import styles from "./ToolTags.module.css";

export function ToolTags({ tools, className }: { tools: string[]; className?: string }) {
  return (
    <span className={`${styles.tags} ${className ?? ""}`}>
      {tools.map((tool) => (
        <span key={tool}>{tool} </span>
      ))}
    </span>
  );
}
