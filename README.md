# FFVB Visuals

[![PR Checks](https://github.com/Hedi-Mokhtar/ffvb-visuals/actions/workflows/pr-check.yml/badge.svg)](https://github.com/Hedi-Mokhtar/ffvb-visuals/actions/workflows/pr-check.yml)

FFVB Visuals generates volleyball match graphics from the French Volleyball Federation's club schedule. It was built for Sport Joie Lille to reduce the weekly work of copying fixture details and scores into social media graphics.

## Example output

| Upcoming match                                                                                              | Results recap                                                                     |
| ----------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------- |
| ![Sport Joie Lille home match announcement with opponent, date, time and venue](docs/examples/upcoming.png) | ![Senior team results recap showing two sample scores](docs/examples/results.png) |

These 630 × 1120 PNGs use fictional opponents and scores. To regenerate them locally, run `node --import tsx docs/examples/generate.ts docs/examples` from the repository root.

## Getting started

Use Node.js 22.13+ within the 22.x release line (CI uses Node 22) and pnpm 10.30.0, as pinned in `package.json`.

```bash
pnpm install --frozen-lockfile
pnpm start
```

The CLI requests adjacent FFVB schedule pages, filters the current and previous calendar weeks, then writes current-week announcements and previous-week results to `output/`. Results are grouped by recognized senior, youth and recreational competition codes. The CLI needs network access to the FFVB schedule. For a network-free rendering check, use the example command above. Run it from the repository root so it can initialize the output directory.

| Environment variable | Purpose                                | Default                      |
| -------------------- | -------------------------------------- | ---------------------------- |
| `CLUB_ID`            | FFVB club identifier                   | `0593506` (Sport Joie Lille) |
| `FFVB_SAISON`        | Season selector passed through to FFVB | Empty                        |
| `PORT`               | Express listening port                 | `3000`                       |

Set variables in your shell before starting the process. The renderers still use Sport Joie Lille branding and team-name rules when a different club ID is supplied.

## Match data API

Run `pnpm run:server` to start the Express server.

| Endpoint                | Returns                                                   |
| ----------------------- | --------------------------------------------------------- |
| `GET /matches/upcoming` | Parsed rows from the FFVB request for the current Monday  |
| `GET /matches/results`  | Parsed rows from the FFVB request for the previous Monday |

Successful responses use `{ "success": true, "data": [...] }`. Rows include the competition, date, time, home and away teams and a `joue` flag. Venue and scores appear when available. Upstream failures return HTTP 500. The endpoints return match data directly. Weekly filtering, category grouping and PNG generation belong to the CLI.

## Development

```bash
pnpm lint
pnpm format:check
pnpm test --run
pnpm build
```

`pnpm build` checks TypeScript without emitting JavaScript. Vitest covers the scraper with an HTML fixture, match processing, generator logic and Express responses. See the [architecture notes](docs/architecture.md) for the pipeline and [roadmap](docs/roadmap.md) for planned work.

## License

The project software is licensed under the [ISC License](LICENSE).

The Sport Joie Lille logo in `assets/logo.png` also appears in the example graphics. The scraper test fixture contains HTML from the Fédération Française de Volley-Ball (FFVB). These materials are outside the scope of the software license. Check the applicable permissions and attribution requirements before redistributing them.
