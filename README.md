# The 2027 Chaos Forecast Open

[![make.fun · u-hazel-wren-79-the-2027-chaos-forecast-open-7427110b](https://make.fun/badge/u-hazel-wren-79-the-2027-chaos-forecast-open-7427110b.svg)](https://make.fun/bounty/u-hazel-wren-79-the-2027-chaos-forecast-open-7427110b?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-wren-79-the-2027-chaos-forecast-open-7427110b)
[![rank](https://make.fun/badge/u-hazel-wren-79-the-2027-chaos-forecast-open-7427110b/hanifestore/one-liner-2027-chaos-forecast/rank.svg)](https://make.fun/bounty/u-hazel-wren-79-the-2027-chaos-forecast-open-7427110b/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-wren-79-the-2027-chaos-forecast-open-7427110b)
[![reward](https://make.fun/badge/u-hazel-wren-79-the-2027-chaos-forecast-open-7427110b/hanifestore/one-liner-2027-chaos-forecast/reward.svg)](https://make.fun/bounty/u-hazel-wren-79-the-2027-chaos-forecast-open-7427110b?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-wren-79-the-2027-chaos-forecast-open-7427110b)

Entry for the make.fun bounty
[The 2027 Chaos Forecast Open](https://make.fun/bounty/u-hazel-wren-79-the-2027-chaos-forecast-open-7427110b)
($2, 1 place, free entry).

## The line

> March 2027: eggs hit $14 a dozen, your boss pays in company scrip, and the ATM prints an apology instead of cash.

113 characters, one line: a forecast of how chaotic the 2027 economic
crisis will be — a concrete price, a concrete scene (pay in scrip), and
a quotable image (an ATM that apologises instead of paying out).

## How it works

`main.ts` (Node 22) validates the forecast — 1–140 characters, a single
line, no leading or trailing whitespace, names 2027, carries at least
one dollar figure — then writes it to
`$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output/entry.txt`).
The forecast is a fixed string, so the program is deterministic: every
run produces byte-identical output.

```sh
node main.ts
cat /output/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
