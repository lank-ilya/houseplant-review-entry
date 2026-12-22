// The annual appraisal, filed by the fern on the windowsill.
import { mkdirSync, writeFileSync } from "node:fs";

const appraisal =
  "Rating: needs improvement — watered me twice in August, exiled me to the dark hallway for 'vibes,' then acted betrayed when I dropped a leaf like a resignation letter.";

function fileTheReview(): void {
  if (appraisal.length > 200) {
    throw new Error(`appraisal runs ${appraisal.length} characters, over the 200 cap`);
  }
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", appraisal + "\n", "utf8");
  console.log(appraisal);
}

fileTheReview();
