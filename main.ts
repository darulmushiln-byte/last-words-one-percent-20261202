import { mkdirSync, writeFileSync } from "node:fs";

const LAST_WORDS = "Tell the charger I loved it. Tell the cord I never did.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LAST_WORDS, "utf8");
