// Entry: write the single word "halfhearted" to /output/entry.txt
import { mkdirSync, writeFileSync } from "node:fs";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", "halfhearted", "utf8");
