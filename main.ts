// One Word Monday — u-aldy998-one-word-monday-5ee29a92
//
// The entry is exactly one word that sums up Monday.
// The word: the Groundhog Day loop — waking up to relive the
// same day over again. Monday is the day that feels like
// yesterday, replayed: same alarm, same commute, same
// inbox, same meetings. One word, no explanation needed.

import { mkdirSync, writeFileSync } from "node:fs";

const word = "Groundhog";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", word, "utf8");
