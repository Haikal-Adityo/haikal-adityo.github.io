/**
 * How far each column starts from the middle, in pictures, with the wall closed
 * and with it open. Follows from the transforms in Hero.module.css and HeroStage.
 */
const STARTS = [
  [-3.5, -0.3, -2.9, -0.9],
  [-2.4, -1.3, -1.9, -1.9],
];

/** Random numbers that are the same in every build, so the wall is too. */
function randomFrom(seed: number) {
  let state = seed;
  return () => {
    state = (state * 1664525 + 1013904223) % 4294967296;
    return state / 4294967296;
  };
}

function shuffle(length: number, random: () => number) {
  const order = Array.from({ length }, (_, index) => index);
  for (let i = length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [order[i], order[j]] = [order[j], order[i]];
  }
  return order;
}

/** The room two equal pictures should have, in pictures, for columns 1, 2 and 3 apart. */
const ROOM = [1.9, 1.2, 0.8];

/** Higher is worse: the same picture close by, or the same two pictures in a row again. */
function penalty(order: number[], column: number, others: number[][]) {
  const { length } = order;
  let sum = 0;
  others.forEach((other, otherColumn) => {
    const room = ROOM[column - otherColumn - 1];
    order.forEach((item, row) => {
      const otherRow = other.indexOf(item);
      for (const start of STARTS) {
        const gap = Math.abs(row + start[column] - otherRow - start[otherColumn]) % length;
        sum += 10 * Math.max(0, room - Math.min(gap, length - gap)) ** 2;
      }
      const next = order[(row + 1) % length];
      if (other[(otherRow + 1) % length] === next) sum += 4;
      if (other[(otherRow + length - 1) % length] === next) sum += 1;
    });
  });
  return sum;
}

/**
 * Four columns that each hold every item once, in random order. Of many
 * shuffles, it keeps the wall where equal pictures stay furthest apart.
 */
export function wallColumns<T>(items: T[]): T[][] {
  const random = randomFrom(7);
  let best: number[][] = [];
  let lowest = Infinity;
  for (let wall = 0; wall < 25; wall++) {
    const orders = [shuffle(items.length, random)];
    let total = 0;
    while (orders.length < 4) {
      const options = Array.from({ length: 900 }, () => {
        const order = shuffle(items.length, random);
        return { order, score: penalty(order, orders.length, orders) };
      });
      const pick = options.reduce((a, b) => (b.score < a.score ? b : a));
      orders.push(pick.order);
      total += pick.score;
    }
    if (total < lowest) [best, lowest] = [orders, total];
  }
  return best.map((order) => order.map((index) => items[index]));
}
