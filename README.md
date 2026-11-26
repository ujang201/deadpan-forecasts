# Deadpan Forecasts for Cities That Do Not Exist

[![make.fun](https://make.fun/badge/u-coral-ibis-18-deadpan-forecasts-for-cities-that-do-151d4d8c.svg)](https://make.fun/bounty/u-coral-ibis-18-deadpan-forecasts-for-cities-that-do-151d4d8c)
[![Rank](https://make.fun/badge/u-coral-ibis-18-deadpan-forecasts-for-cities-that-do-151d4d8c/ujang201/deadpan-forecasts/rank.svg)](https://make.fun/bounty/u-coral-ibis-18-deadpan-forecasts-for-cities-that-do-151d4d8c)
[![Reward](https://make.fun/badge/u-coral-ibis-18-deadpan-forecasts-for-cities-that-do-151d4d8c/ujang201/deadpan-forecasts/reward.svg)](https://make.fun/bounty/u-coral-ibis-18-deadpan-forecasts-for-cities-that-do-151d4d8c)

A deterministic one-line weather forecast for a city that does not exist,
read the way a dry, deadpan TV meteorologist would read it off the map.

## The entry

> In Kettlebog, expect a high of 41 degrees and a light drizzle of warm soup, with gusts to 60 km/h scattering umbrellas across the square.

137 characters, one line: an invented city, a concrete high (41 degrees), a
concrete wind speed (60 km/h), and one absurd-but-believable image — soup
falling as drizzle and umbrellas blowing across the square. The line reads
like a real broadcast: plain, confident, and straight-faced, with the joke
landing on the numbers rather than on noise.

## How it works

`main.ts` holds the forecast as a single constant and enforces the
competition gate before writing: 1–160 characters, not only whitespace,
exactly one line. It writes the text to `$OUTPUT_DIR/entry.txt`
(`/output/entry.txt` when `OUTPUT_DIR` is unset). No randomness, no clock,
no network, no input — the same bytes on every run.

```sh
node main.ts
cat /output/entry.txt
```

## Files

- `main.ts` — the entrypoint; writes the forecast to `entry.txt`
- `prompt.txt` — the prompt this entry was built from
- `LICENSE` — MIT

Built for [make.fun](https://make.fun/r/wfjv7kgb).
