import Matter from "matter-js";
import { clamp } from "@/lib/maths";

const { Bodies, Body, Composite, Constraint, Engine, Sleeping } = Matter;

type Point = { x: number; y: number };

export type Pile = {
  step: (elapsed: number) => void;
  /** Straight to the end, for reduced motion. */
  settle: () => void;
  grab: (index: number, at: Point) => void;
  drag: (to: Point) => void;
  drop: () => void;
  hop: (index: number) => void;
  clear: () => void;
};

type Options = {
  elements: HTMLElement[];
  blocks: { width: number; height: number; round: number }[];
  /** Of the column. */
  width: number;
  height: number;
  scale: number;
};

const FASTEST = 28;

/** The physics behind the footer blocks. In its own file, so Matter.js only loads with it. */
export function createPile({ elements, blocks, width, height, scale }: Options): Pile {
  const engine = Engine.create({ enableSleeping: true });
  engine.gravity.y = 1.15;

  const wall = (x: number, y: number, w: number, h: number) =>
    Bodies.rectangle(x, y, w, h, { isStatic: true, friction: 0.7 });
  // A floor, and two sides that reach far above the column.
  const edges = [
    wall(width / 2, height + 60, width * 3, 120),
    wall(-60, height / 2 - 1500, 120, height + 4000),
    wall(width + 60, height / 2 - 1500, 120, height + 4000),
  ];

  const bodies = blocks.map((block, i) => {
    const w = block.width * scale;
    const h = block.height * scale;
    // Three across, each a little higher than the last, so they fall one by one.
    const x = ((i % 3) + 0.5) * (width / 3) + Math.sin(i * 5) * 30 * scale;
    return Bodies.rectangle(
      clamp(x, w / 2 + 4, width - w / 2 - 4),
      -h - i * 105 * scale,
      w,
      h,
      {
        chamfer: { radius: Math.min(block.round * scale, h / 2 - 0.5, w / 2 - 0.5) },
        restitution: 0.28,
        friction: 0.55,
        density: 0.0012,
        angle: Math.sin(i * 2.3) * 0.5,
      },
    );
  });
  Composite.add(engine.world, [...edges, ...bodies]);

  let hold: Matter.Constraint | null = null;

  const paint = () => {
    bodies.forEach((body, i) => {
      const x = body.position.x - (blocks[i].width * scale) / 2;
      const y = body.position.y - (blocks[i].height * scale) / 2;
      elements[i].style.transform = `translate(${x}px, ${y}px) rotate(${body.angle}rad)`;
      elements[i].style.visibility = body.position.y > -blocks[i].height * scale ? "visible" : "";
    });
  };

  const drop = () => {
    if (hold) Composite.remove(engine.world, hold);
    hold = null;
  };

  return {
    step(elapsed) {
      if (!hold && bodies.every((body) => body.isSleeping)) return;
      // Matter.js is only steady with steps of up to 16.7 milliseconds.
      const steps = Math.ceil(elapsed / 20);
      for (let i = 0; i < steps; i++) Engine.update(engine, Math.min(elapsed / steps, 16.6));
      bodies.forEach((body, i) => {
        const { x, y } = body.velocity;
        // A wild throw could jump through a wall.
        if (Math.hypot(x, y) > 38) {
          Body.setVelocity(body, {
            x: clamp(x, -FASTEST, FASTEST),
            y: clamp(y, -FASTEST, FASTEST),
          });
        }
        const lost =
          body.position.y > height + 200 ||
          body.position.x < -200 ||
          body.position.x > width + 200;
        if (lost) Body.setPosition(body, { x: width / 2, y: -blocks[i].height * scale });
      });
      paint();
    },
    settle() {
      for (let i = 0; i < 900; i++) Engine.update(engine, 16);
      paint();
    },
    grab(index, at) {
      drop();
      const body = bodies[index];
      Sleeping.set(body, false);
      hold = Constraint.create({
        pointA: at,
        bodyB: body,
        pointB: { x: at.x - body.position.x, y: at.y - body.position.y },
        stiffness: 0.16,
        damping: 0.12,
        length: 0,
      });
      Composite.add(engine.world, hold);
    },
    drag(to) {
      if (!hold) return;
      hold.pointA = to;
      // Blocks that lean on this one have to notice that it moves.
      bodies.forEach((body) => Sleeping.set(body, false));
    },
    drop,
    hop(index) {
      const body = bodies[index];
      Sleeping.set(body, false);
      Body.setVelocity(body, { x: (Math.random() - 0.5) * 5, y: -8.5 });
      Body.setAngularVelocity(body, (Math.random() - 0.5) * 0.16);
    },
    clear() {
      Composite.clear(engine.world, false);
      Engine.clear(engine);
    },
  };
}
