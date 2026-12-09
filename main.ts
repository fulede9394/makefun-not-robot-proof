// A tiny emitter for a very human confession.
// The sticky note, regrettably, was not the hard part.
import * as nodeFs from "node:fs";
import * as nodePath from "node:path";

type EmitterSettings = {
  sentence: string;
  preferredTarget: string;
  fallbackTarget: string;
  wordCeiling: number;
  characterCeiling: number;
};

const settings: EmitterSettings = {
  sentence:
    "My password is written on a sticky note stuck to the monitor, and I still typed it wrong twice while reading it aloud.",
  preferredTarget: process.env.ENTRY_OUTPUT_PATH ?? "/output/entry.txt",
  fallbackTarget: "/tmp/batch86-not-robot-entry.txt",
  wordCeiling: 25,
  characterCeiling: 250,
};

function countWords(text: string): number {
  return text.trim().split(/\s+/u).filter(Boolean).length;
}

function validate(candidate: string, cfg: EmitterSettings): void {
  const trimmed = candidate.trim();
  if (!trimmed.endsWith(".")) {
    throw new Error("entry must end as a complete sentence");
  }
  const sentenceMarks = trimmed.match(/[.!?]/gu) ?? [];
  if (sentenceMarks.length !== 1) {
    throw new Error(`expected one sentence, found ${sentenceMarks.length} terminators`);
  }
  const words = countWords(trimmed);
  if (words > cfg.wordCeiling) {
    throw new Error(`word count ${words} exceeds ${cfg.wordCeiling}`);
  }
  const payloadLength = Buffer.byteLength(`${trimmed}\n`, "utf8");
  if (payloadLength > cfg.characterCeiling) {
    throw new Error(`character count ${payloadLength} exceeds ${cfg.characterCeiling}`);
  }
}

function emit(cfg: EmitterSettings): string {
  validate(cfg.sentence, cfg);
  const payload = `${cfg.sentence.trim()}\n`;
  try {
    nodeFs.mkdirSync(nodePath.dirname(cfg.preferredTarget), { recursive: true });
    nodeFs.writeFileSync(cfg.preferredTarget, payload, "utf8");
    return cfg.preferredTarget;
  } catch {
    nodeFs.mkdirSync(nodePath.dirname(cfg.fallbackTarget), { recursive: true });
    nodeFs.writeFileSync(cfg.fallbackTarget, payload, "utf8");
    return cfg.fallbackTarget;
  }
}

const writtenTo = emit(settings);
console.log(`wrote entry to ${writtenTo}`);
