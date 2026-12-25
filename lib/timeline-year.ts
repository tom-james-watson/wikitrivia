/** Format an astronomical (Wikidata RDF) year for a historical timeline. */
export function formatTimelineYear(year: number): string {
  return year <= 0 ? `${1 - year} BCE` : String(year);
}
