import { mkdirSync, writeFileSync } from "node:fs";

const excuse =
  "Sorry I'm late—I parallel parked in front of a driving school and they gave me a C-minus.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", excuse, "utf8");
