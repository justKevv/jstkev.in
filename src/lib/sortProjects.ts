import type { CollectionEntry } from "astro:content";

type Project = CollectionEntry<"projects">;

const MONTHS = ["jan", "feb", "mar", "apr", "may", "jun", "jul", "aug", "sep", "oct", "nov", "dec"];
const MONTH_PATTERN = /\b(january|jan|february|feb|march|mar|april|apr|may|june|jun|july|jul|august|aug|september|sep|october|oct|november|nov|december|dec)\b/gi;

// "always ongoing" sorts first, undated entries last, otherwise by the end date of the range.
function dateSortKey(date: string): number {
  if (/ongoing/i.test(date)) return Infinity;
  const shortDate = date.trim().match(/^([a-z]{3})\s+['’](\d{2})$/i);
  if (shortDate) {
    const month = MONTHS.indexOf(shortDate[1].toLowerCase());
    if (month !== -1) return (2000 + Number(shortDate[2])) * 10_000 + (month + 1) * 100 + 31;
  }

  const year = [...date.matchAll(/\b(\d{4})\b/g)].at(-1)?.[1];
  if (!year) return -Infinity;

  const monthMatch = [...date.matchAll(MONTH_PATTERN)].at(-1);
  if (!monthMatch || monthMatch.index === undefined) return Number(year) * 10_000;

  const month = monthMatch[0].slice(0, 3).toLowerCase();
  const beforeMonth = date.slice(0, monthMatch.index);
  const afterMonth = date.slice(monthMatch.index + monthMatch[0].length);
  const day = afterMonth.match(/^\s*(\d{1,2})\b/)?.[1]
    ?? beforeMonth.match(/(\d{1,2})\s*$/)?.[1]
    ?? "31";

  return Number(year) * 10_000 + (MONTHS.indexOf(month) + 1) * 100 + Number(day);
}

export function sortProjects(projects: Project[]): Project[] {
  return projects.toSorted((a, b) => dateSortKey(b.data.date) - dateSortKey(a.data.date));
}
