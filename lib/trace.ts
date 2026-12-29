export type Trace = {
  fontSize: number;
  /** In em. */
  letterSpacing: number;
  left: number;
  top: number;
  width: number;
  height: number;
  /** From the top of the element. */
  baseline: number;
};

/**
 * Where a Tech Text canvas has to sit so its letters cover the real ones in
 * `element`. Tech Text keeps its ink within 90% of the width and 66% of the height.
 */
export function trace(element: HTMLElement, text: string): Trace | null {
  const look = getComputedStyle(element);
  const fontSize = parseFloat(look.fontSize);
  const ruler = document.createElement("canvas").getContext("2d");
  if (!ruler) return null;
  ruler.font = `${look.fontWeight} ${fontSize}px ${look.fontFamily}`;
  if ("letterSpacing" in ruler) ruler.letterSpacing = look.letterSpacing;
  const ink = ruler.measureText(text);

  // An empty inline block stands on the baseline.
  const probe = document.createElement("i");
  probe.style.cssText = "display:inline-block;width:0;height:0";
  element.append(probe);
  const elementTop = element.getBoundingClientRect().top;
  const baseline = probe.getBoundingClientRect().bottom - elementTop;
  probe.remove();

  const inkWidth = ink.actualBoundingBoxLeft + ink.actualBoundingBoxRight;
  const inkHeight = ink.actualBoundingBoxAscent + ink.actualBoundingBoxDescent;
  // The browser puts text on whole pixels, so the canvas text has to start on one too.
  const wholeStart = (size: number, origin: number, share: number) =>
    size + (Math.ceil(origin) - origin) / share;
  const minWidth = (inkWidth / 0.9) * 1.02;
  const width = wholeStart(minWidth, minWidth * 0.05 + ink.actualBoundingBoxLeft, 0.05);
  const minHeight = (inkHeight / 0.66) * 1.02;
  const height = wholeStart(
    minHeight,
    (minHeight - inkHeight) / 2 + ink.actualBoundingBoxAscent,
    0.5,
  );

  return {
    fontSize,
    letterSpacing: parseFloat(look.letterSpacing) / fontSize,
    left: -(width * 0.05 + ink.actualBoundingBoxLeft),
    top:
      Math.round(elementTop + baseline) -
      elementTop -
      ((height - inkHeight) / 2 + ink.actualBoundingBoxAscent),
    width,
    height,
    baseline,
  };
}

/** Calls back once every canvas in `container` shows its letters, so the real ones can hide. */
export function whenDrawn(container: HTMLElement, count: number, callback: () => void) {
  let request = requestAnimationFrame(function check() {
    const canvases = [...container.querySelectorAll("canvas")];
    // A canvas is 300 x 150 until Tech Text sizes and draws it.
    const drawn = canvases.length === count && canvases.every((canvas) => canvas.width !== 300);
    request = requestAnimationFrame(drawn ? callback : check);
  });
  return () => cancelAnimationFrame(request);
}

/** The font has to be there before text can be measured. */
export function loadFontOf(element: HTMLElement, text: string) {
  const { fontFamily, fontWeight } = getComputedStyle(element);
  return document.fonts.load(`${fontWeight} 40px ${fontFamily}`, text).catch(() => []);
}
