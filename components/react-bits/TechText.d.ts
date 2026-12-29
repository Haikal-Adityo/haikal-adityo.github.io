import type { CSSProperties, JSX } from "react";

export type TechTextProps = {
  text?: string;
  /** Leave empty to read the inherited font. */
  fontFamily?: string;
  fontWeight?: number;
  fontSize?: number;
  /** In em. */
  letterSpacing?: number;
  color?: string;
  accentColor?: string;
  align?: "left" | "center" | "right";
  reach?: number;
  softness?: number;
  dashLength?: number;
  dashGap?: number;
  strokeWidth?: number;
  lineStyle?: "dashed" | "solid";
  reveal?: "letter" | "area";
  specks?: number;
  selection?: boolean;
  labels?: boolean;
  draggable?: boolean;
  bounce?: number;
  /** "random" was added for this site: outline one random letter, then rest. */
  sweep?: boolean | "random";
  speed?: number;
  clickKick?: boolean;
  intro?: string;
  introDuration?: number;
  guides?: boolean;
  className?: string;
  style?: CSSProperties;
};

export default function TechText(props: TechTextProps): JSX.Element;
