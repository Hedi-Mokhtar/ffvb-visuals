# Architecture

```mermaid
flowchart TD
    FFVB["FFVB club schedule HTML"] --> Fetch["Axios fetch and ISO-8859-1 decoding"]
    Fetch --> Parse["Cheerio table parsing"]
    Parse --> API["Express match data endpoints"]
    Parse --> Weeks["CLI calendar-week filtering"]
    Weeks --> Upcoming["Current week grouped by competition and date"]
    Weeks --> Played["Previous week rows with numeric scores"]
    Played --> Categories["Results classified by competition prefix"]
    Upcoming --> SVG["SVG composition"]
    Categories --> SVG
    SVG --> Sharp["Sharp rasterization and logo compositing"]
    Sharp --> PNG["PNG files in output/"]
```

- [Scraper](../src/scraper/scraper.ts) builds requests from a club ID, season and a local Monday timestamp. The parser reads table cells by position and recognizes played matches from two numeric scores. Layout changes upstream can look like an empty schedule.
- [Match rules](../src/matches) interpret day/month values relative to the selected week and use competition prefixes for categories. New codes need review because unrecognized competitions are left out of results graphics. Upcoming graphics group by competition and date and use the first row's time and venue.
- [Renderers](../src/generator) build SVG layouts and use Sharp to composite the club logo and rasterize PNGs. Results paginate across graphics. Local font availability can affect the rendered text. The logo, category mapping and team matching are specific to Sport Joie Lille.
- [API](../src/api) reuses the scraper to expose JSON. Requests fetch FFVB on demand. The CLI combines adjacent responses before filtering, whereas the API exposes a single response per request.
- [Checks](../.github/workflows/pr-check.yml) run linting, formatting, Vitest with LCOV output and TypeScript validation. SonarCloud consumes the LCOV report and requires repository configuration. Automated renderer tests mock Sharp. The README examples were rendered with the native library.
