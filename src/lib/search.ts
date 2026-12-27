/** Lowercases and strips diacritics so "he thong" finds "Hệ thống". */
export function normalize(text: string): string {
  return text.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[đĐ]/g, "d").toLowerCase();
}

/** True when every word of the query appears somewhere in the text. */
export function matches(text: string, query: string): boolean {
  const haystack = normalize(text);
  return normalize(query).split(/\s+/).filter(Boolean).every((word) => haystack.includes(word));
}
