/**
 * Builds URL search parameters for advocate search
 */
export function buildSearchParams(terms: string[], inputValue: string, page: number = 1, limit: number = 200): URLSearchParams {
  const searchParams = new URLSearchParams();
  
  // Add all search terms to the query
  terms.forEach(term => searchParams.append('terms', term));
  
  // Add current input as a search term if it exists
  if (inputValue.trim()) {
    searchParams.append('terms', inputValue.trim());
  }
  
  searchParams.append('page', page.toString());
  searchParams.append('limit', limit.toString());
  
  return searchParams;
}