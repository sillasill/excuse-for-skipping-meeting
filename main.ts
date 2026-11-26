// Writes a single funny excuse for skipping a pointless meeting to /output/entry.txt.
// The laugh comes from the recursion: the meeting that excuses you from the meeting is itself the most pointless meeting of all.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE = "Sorry, I can't make this meeting — I've just been invited to a meeting about this meeting, and it starts five minutes earlier.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
