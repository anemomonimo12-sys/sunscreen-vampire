import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Your daughter's beach wedding is at noon, and you've been pale for four centuries. Our SPF 5000 — dermatologist-approved for the undead — gets you through the vows, the cake, and the photos.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE + "\n", "utf8");
