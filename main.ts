// Monday, summed up in a single sentence, saved to disk.
import { mkdirSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";

const review =
  "Monday showed up uninvited, ate the last of my weekend, and left the dishes in the sink.";

function vetReview(line: string): void {
  const words = line.trim().split(/\s+/);
  if (words.length < 5) throw new Error("a review needs more than a shrug");
  if (/\n/.test(line)) throw new Error("reviews are one line here, not a saga");
  if (!line.endsWith(".")) throw new Error("the review should end with a full stop");
}

vetReview(review);

const outFolder = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outFolder, { recursive: true });
writeFileSync(resolve(outFolder, "entry.txt"), review, "utf8");

// Closing thought: Monday does not knock, it lets itself in.
