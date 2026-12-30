/**
 * Smart catalog search helper:
 * - Accent/diacritic insensitive ("iluminacion" matches "Iluminación")
 * - Hyphen/space/punctuation insensitive for norm codes ("nom011", "nom 011", "nadf005")
 * - Single-character typo/omission tolerance for words of length >= 4 ("iluminacin" -> "iluminacion")
 */

export function normalizeSearchText(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
}

export function compactCode(value: string): string {
  return normalizeSearchText(value).replace(/[^a-z0-9]/g, '');
}

function isWithinEditDistanceOne(a: string, b: string): boolean {
  if (a === b) return true;
  const lenA = a.length;
  const lenB = b.length;
  if (Math.abs(lenA - lenB) > 1) return false;

  let i = 0;
  let j = 0;
  let edits = 0;

  while (i < lenA && j < lenB) {
    if (a[i] === b[j]) {
      i += 1;
      j += 1;
    } else {
      edits += 1;
      if (edits > 1) return false;
      if (lenA > lenB) {
        i += 1;
      } else if (lenB > lenA) {
        j += 1;
      } else {
        i += 1;
        j += 1;
      }
    }
  }

  if (i < lenA || j < lenB) edits += 1;
  return edits <= 1;
}

function tokenMatchesWords(token: string, words: string[]): boolean {
  if (words.some((w) => w.includes(token))) return true;
  if (token.length < 4) return false;

  for (const word of words) {
    if (word.length < 4) continue;
    if (isWithinEditDistanceOne(token, word)) return true;
    // Also allow 1-char omission/typo against word prefixes of similar length
    if (word.length > token.length) {
      const prefix = word.slice(0, token.length + 1);
      if (isWithinEditDistanceOne(token, prefix)) return true;
    }
  }
  return false;
}

export function matchesSmartSearch(
  rawQuery: string,
  haystack: string,
  code = '',
): boolean {
  const normQuery = normalizeSearchText(rawQuery);
  if (!normQuery) return true;

  const normHaystack = normalizeSearchText(haystack);
  if (normHaystack.includes(normQuery)) return true;

  // Compact match for norm codes written without hyphens or with extra spaces (e.g. "nom011", "nom 010", "nadf005")
  const compactQuery = compactCode(rawQuery);
  if (compactQuery.length >= 3) {
    if (code && compactCode(code).includes(compactQuery)) return true;
    if (compactCode(haystack).includes(compactQuery)) return true;
  }

  // Token-by-token match with 1-character fuzzy tolerance
  const tokens = normQuery
    .split(/[^a-z0-9]+/)
    .filter((t) => t.length > 0);
  if (!tokens.length) return true;

  const words = normHaystack
    .split(/[^a-z0-9]+/)
    .filter((w) => w.length > 0);

  return tokens.every((token) => tokenMatchesWords(token, words));
}

export interface QuickSearchEntry {
  code: string;
  title: string;
  area: string;
  href: string;
  search: string;
}

export interface QuickSearchResult<T extends QuickSearchEntry = QuickSearchEntry> {
  matches: T[];
  countsByArea: Record<string, number>;
  totalForQuery: number;
}

export function filterQuickSearch<T extends QuickSearchEntry>(
  items: readonly T[],
  rawQuery: string,
  area = 'all',
): QuickSearchResult<T> {
  const query = rawQuery.trim();
  const queryMatches = query
    ? items.filter((item) => matchesSmartSearch(query, item.search, item.code))
    : [...items];

  const countsByArea: Record<string, number> = {};
  for (const item of queryMatches) {
    countsByArea[item.area] = (countsByArea[item.area] || 0) + 1;
  }

  const matches =
    area === 'all'
      ? queryMatches
      : queryMatches.filter((item) => item.area === area);

  return {
    matches,
    countsByArea,
    totalForQuery: queryMatches.length,
  };
}
