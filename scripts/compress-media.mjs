/**
 * Turns raw work into web-ready files and points src/content/work.ts at them.
 *
 *   1. Put the raw file in public/assets-src/ (git-ignored).
 *   2. Add its line to src/content/work.ts with src: "/assets-src/…". For a film, an optional
 *      `at: 12.5` (seconds) picks where its still and preview start; the default is 45% in.
 *   3. FFMPEG=/path/to/ffmpeg npm run media
 *
 * Only lines still pointing at /assets-src/ are converted, so it is safe to run again. Output, in public/work/:
 *   still   name.webp        up to 1600 x 2000
 *   film    name.mp4         720p H.264, sound kept, starts before it has fully loaded
 *           name.webp        its still
 *           name-loop.mp4    5 silent seconds for hover and the moving strips
 * Names carry a hash of the raw file, so they can be cached forever: a changed piece gets a new name.
 */
import { spawnSync } from "node:child_process";
import { createHash } from "node:crypto";
import { mkdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { constants, setPriority } from "node:os";
import sharp from "sharp";

const FFMPEG = process.env.FFMPEG ?? "ffmpeg";
const LIST = "src/content/work.ts";
const OUT = "public/work";
const LOOP_SECONDS = 5;

// Stay out of the way of whatever else the machine is doing (ffmpeg inherits this).
setPriority(constants.priority.PRIORITY_BELOW_NORMAL);
mkdirSync(OUT, { recursive: true });

function ffmpeg(args) {
  const r = spawnSync(FFMPEG, ["-hide_banner", "-y", ...args], { encoding: "utf8" });
  if (r.error) throw new Error(`Can't run ffmpeg (${r.error.message}). Set FFMPEG to its path.`);
  return r;
}

function encode(args) {
  const r = ffmpeg(["-v", "error", ...args]);
  if (r.status !== 0) throw new Error(r.stderr);
}

/** Scale so the short side is at most `px`; never enlarge. */
const shortSide = (px) => `scale=w='if(gt(iw,ih),-2,min(${px},iw))':h='if(gt(iw,ih),min(${px},ih),-2)'`;
const H264 = ["-c:v", "libx264", "-preset", "slow", "-pix_fmt", "yuv420p", "-threads", "6", "-movflags", "+faststart"];

async function still(raw, out) {
  const img = await sharp(raw)
    .rotate()
    .resize({ width: 1600, height: 2000, fit: "inside", withoutEnlargement: true })
    .webp({ quality: 80 })
    .toBuffer({ resolveWithObject: true });
  // An already small WebP only loses quality by going round again.
  const asIs = raw.endsWith(".webp") && statSync(raw).size <= img.data.length;
  writeFileSync(`${out}.webp`, asIs ? readFileSync(raw) : img.data);
  const { width, height } = await sharp(`${out}.webp`).metadata();
  return [width, height];
}

async function film(raw, out, at) {
  const info = ffmpeg(["-i", raw]).stderr;
  const [, h, m, s] = info.match(/Duration: (\d+):(\d+):([\d.]+)/);
  const seconds = h * 3600 + m * 60 + Number(s);
  const fps = Number(info.match(/([\d.]+) fps/)?.[1] ?? 30);
  const rate = fps > 31 ? ["-r", "30"] : [];
  const start = String(Math.max(0, Math.min(at ?? seconds * 0.45, seconds - LOOP_SECONDS)));

  encode(["-i", raw, "-map", "0:v:0", "-map", "0:a:0?", "-vf", shortSide(720), ...rate, ...H264,
    "-crf", "26", "-maxrate", "3M", "-bufsize", "6M", "-c:a", "aac", "-b:a", "96k", "-ac", "2", `${out}.mp4`]);
  // Some films arrive already well compressed: if ours isn't smaller, keep theirs, only made to start fast.
  if (statSync(`${out}.mp4`).size >= statSync(raw).size && /Video: h264/.test(info))
    encode(["-i", raw, "-map", "0:v:0", "-map", "0:a:0?", "-c", "copy", "-movflags", "+faststart", `${out}.mp4`]);
  encode(["-ss", start, "-i", raw, "-t", String(LOOP_SECONDS), "-an", "-vf", shortSide(400), ...rate, ...H264,
    "-crf", "28", "-maxrate", "900k", "-bufsize", "1800k", `${out}-loop.mp4`]);
  encode(["-ss", start, "-i", raw, "-frames:v", "1", "-vf", shortSide(720), "-c:v", "libwebp", "-quality", "78", `${out}.webp`]);
  const { width, height } = await sharp(`${out}.webp`).metadata();
  return [width, height];
}

const lines = readFileSync(LIST, "utf8").split("\n");
let slug = "";
let n = 0;
let done = 0;
for (const [i, line] of lines.entries()) {
  const format = line.match(/^ {2}"?([\w-]+)"?: \[/);
  if (format) [slug, n] = [format[1], 0];
  const src = line.match(/ src: "([^"]+)"/)?.[1];
  if (!src) continue;
  n++;
  if (!src.startsWith("/assets-src/")) continue;

  const raw = `public${src}`;
  const at = line.match(/ at: ([\d.]+),/)?.[1];
  const hash = createHash("sha1").update(readFileSync(raw)).update(at ?? "").digest("hex").slice(0, 6);
  const name = `${slug}-${String(n).padStart(2, "0")}-${hash}`;
  const isFilm = line.includes("video: true");
  const [w, h] = isFilm ? await film(raw, `${OUT}/${name}`, at && Number(at)) : await still(raw, `${OUT}/${name}`);

  lines[i] = line
    .replace(/ at: [\d.]+,/, "")
    .replace(/ src: "[^"]+"/, () => ` src: "/work/${name}.${isFilm ? "mp4" : "webp"}"`)
    .replace(/ w: \d+, h: \d+/, ` w: ${w}, h: ${h}`);
  writeFileSync(LIST, lines.join("\n")); // saved as we go: a stopped run picks up where it left off
  done++;
  console.log(`${name}  ${(statSync(raw).size / 1e6).toFixed(1)} MB -> ${(statSync(`${OUT}/${name}.${isFilm ? "mp4" : "webp"}`).size / 1e6).toFixed(2)} MB`);
}
console.log(`${done} converted`);
