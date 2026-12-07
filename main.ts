// The 2027 Chaos Forecast Open
// Writes a single forecast line for the 2027 economic crisis to
// /output/entry.txt. The forecast is a fixed string: the entry is the
// line itself, so the program is deterministic by construction —
// same output every run.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const FORECAST =
  "March 2027: eggs hit $14 a dozen, your boss pays in company scrip, and the ATM prints an apology instead of cash.";

// Generic single-line gate: the bounty allows 1-140 characters, one
// line, no leading/trailing whitespace. Anything outside that range
// must fail loudly instead of writing a bad entry.
function validateLine(line, maxChars) {
  if (line.length < 1 || line.length > maxChars) {
    throw new Error(`line must be 1-${maxChars} characters, got ${line.length}`);
  }
  if (/[\r\n]/.test(line)) {
    throw new Error("line must be a single line, no line breaks allowed");
  }
  if (line !== line.trim()) {
    throw new Error("line must not start or end with whitespace");
  }
  return line;
}

// Forecast-specific checks, on top of the generic gate: the line must
// name the year it forecasts and carry at least one concrete figure,
// so a vague line about "the economy" can never slip through.
function validateForecast(forecast) {
  validateLine(forecast, 140);
  if (!/2027/.test(forecast)) {
    throw new Error("forecast must name the year 2027");
  }
  if (!/\$\d+/.test(forecast)) {
    throw new Error("forecast must carry at least one concrete dollar figure");
  }
  return forecast;
}

validateForecast(FORECAST);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), FORECAST, "utf8");
