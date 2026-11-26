import { mkdirSync, writeFileSync } from "node:fs";

// One line, under 200 characters: the whole entry.
const joke =
  "I set my out-of-office to 'per my last email': even on holiday, I'm not losing that argument.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", joke, "utf8");
