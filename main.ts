import { mkdirSync, writeFileSync } from "node:fs";

const excuse =
  "Sorry I'm late—my smart lock updated overnight and wouldn't let me leave without two-factor.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", excuse, "utf8");
