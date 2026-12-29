// Makes the 800 x 500 copies used by the hero wall and the project list.
// Runs by itself before `npm run dev` and `npm run build`.
import { mkdir, readdir, stat } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const from = path.join("public", "projects");
const to = path.join(from, "small");

const changedAt = (file) =>
  stat(file).then(
    (info) => info.mtimeMs,
    () => 0,
  );

await mkdir(to, { recursive: true });

for (const name of await readdir(from)) {
  if (!/\.(webp|jpe?g|png)$/i.test(name)) continue;
  const source = path.join(from, name);
  const target = path.join(to, `${path.parse(name).name}.webp`);
  if ((await changedAt(target)) >= (await changedAt(source))) continue;
  await sharp(source)
    .resize(800, 500, { fit: "cover", position: "top" })
    .webp({ quality: 80 })
    .toFile(target);
  console.log(`Made ${target}`);
}
