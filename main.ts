import { mkdirSync, writeFileSync, chmodSync } from "node:fs";

// One label, printed plainly, with the stubborn bit saved for last.
const label =
  "WARNING: Pushes a door marked pull, then pushes harder to protect its dignity.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", label, "utf8");
chmodSync("/output/entry.txt", 0o644);
