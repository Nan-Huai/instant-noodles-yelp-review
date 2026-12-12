// One pack of instant noodles reviews its owner, Yelp-style, in one line.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const review: string =
  "★★☆☆☆ He tore me open at 2:12 a.m. — third packet this week — and drafted a text to his ex, deleted by my last noodle. Five stars for restraint; two for needing noodles as a chaperone.";

function pickOutputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv) return fromEnv;
  try {
    mkdirSync("/output", { recursive: true });
    return "/output";
  } catch {
    return join(process.cwd(), "out");
  }
}

if (review.length < 1 || review.length > 199 || !review.trim()) {
  throw new Error(`review must be 1-199 non-blank characters, got ${review.length}`);
}

const outDir = pickOutputDir();
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), review, "utf8");
console.log(review);
console.log(`(${review.length} characters)`);
