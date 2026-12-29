import { copyFile, mkdir } from "node:fs/promises";
import { join } from "node:path";
import {
  generateResultsVisual,
  generateUpcomingVisual,
} from "../../src/generator/index.js";
import type { Match } from "../../src/scraper/scraper.js";
import { groupUpcomingMatches } from "../../src/matches/groupMatches.js";
import { groupMatchesByCategory } from "../../src/matches/categories.js";

const fixture: Match = {
  competition: "PFA - Pré-Nationale Féminine",
  date: "14/03",
  heure: "18:00",
  domicile: "LILLE SJ",
  exterieur: "VOLLEY CLUB DEMO",
  salle: "Gymnase du Centre",
  joue: false,
};

const [upcoming] = groupUpcomingMatches([fixture]);
const [, , directory] = process.argv;
if (!upcoming || !directory)
  throw new Error("Pass an example output directory.");

await mkdir("output", { recursive: true });
await mkdir(directory, { recursive: true });

const announcement = await generateUpcomingVisual(upcoming);
const { seniors } = groupMatchesByCategory([
  { ...fixture, joue: true, scoreDomicile: "3", scoreExterieur: "1" },
  {
    ...fixture,
    competition: "1FA - Régionale 1 Féminine",
    domicile: "VOLLEY CLUB EXEMPLE",
    exterieur: "LILLE SJ",
    joue: true,
    scoreDomicile: "3",
    scoreExterieur: "2",
  },
]);
const [results] = await generateResultsVisual(seniors, "seniors");
if (!results) throw new Error("Expected a results graphic.");

await copyFile(announcement, join(directory, "upcoming.png"));
await copyFile(results, join(directory, "results.png"));
