import { mkdirSync, writeFileSync } from "node:fs";

// The pitch: a vampire dad at his daughter's noon beach wedding.
// Hook first (the occasion + the 400-year problem), then the product
// as the punchline that lets him survive the whole day.
const HOOK =
  "Your daughter's beach wedding is at noon, and you haven't seen the sun in four centuries.";
const PITCH =
  "SPF 5000 — dermatologist-approved for the undead — gets you through the vows, the cake, and every photo.";

const LINE = `${HOOK} ${PITCH}`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE + "\n", "utf8");
