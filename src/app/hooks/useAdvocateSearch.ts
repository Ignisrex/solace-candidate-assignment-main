import { useState, useEffect, useCallback } from "react";
import { Advocate } from "../../db/schema";

// Simple debounce hook
function useDebounce<T>(value: T, delay: number): T {
  const [debouncedValue, setDebouncedValue] = useState<T>(value);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => {
      clearTimeout(handler);
    };
  }, [value, delay]);

  return debouncedValue;
}

interface PaginationInfo {
  page: number;
  limit: number;
  total: number;
  hasMore: boolean;
}

interface SearchState {
  advocates: Advocate[];
  loading: boolean;
  error: string | null;
  pagination: PaginationInfo | null;
}

export function useAdvocateSearch() {
  const [searchTerms, setSearchTerms] = useState<string[]>([]);
  const [currentInput, setCurrentInput] = useState("");
  const debouncedInput = useDebounce(currentInput, 300);
  const [initialized, setInitialized] = useState(false);
  const [searchState, setSearchState] = useState<SearchState>({
    advocates: [],
    loading: true, // Start with loading true for initial load
    error: null,
    pagination: null
  });

  // Fetch advocates based on search terms and current input
  const fetchAdvocates = useCallback(async (terms: string[], inputValue: string = "", page: number = 1) => {
    setSearchState(prev => ({ ...prev, loading: true, error: null }));
    
    try {
      const searchParams = new URLSearchParams();
      
      // Add all search terms to the query
      terms.forEach(term => searchParams.append('terms', term));
      
      // Add current input as a search term if it exists
      if (inputValue.trim()) {
        searchParams.append('terms', inputValue.trim());
      }
      
      searchParams.append('page', page.toString());
      searchParams.append('limit', '200');
      
      const response = await fetch(`/api/advocates?${searchParams.toString()}`);
      
      if (!response.ok) {
        throw new Error('Failed to fetch advocates');
      }
      
      const result = await response.json();
      
      setSearchState(prev => ({
        ...prev,
        advocates: page === 1 ? result.data : [...prev.advocates, ...result.data],
        loading: false,
        pagination: result.pagination
      }));
    } catch (error) {
      setSearchState(prev => ({
        ...prev,
        loading: false,
        error: error instanceof Error ? error.message : 'An error occurred'
      }));
    }
  }, []);

  // Initial load effect
  useEffect(() => {
    if (!initialized) {
      setInitialized(true);
      fetchAdvocates([], "", 1);
    }
  }, [initialized]);

  // Trigger search when search terms or debounced input change (after initialization)
  useEffect(() => {
    if (initialized) {
      fetchAdvocates(searchTerms, debouncedInput, 1);
    }
  }, [searchTerms, debouncedInput, initialized, fetchAdvocates]);

  const addSearchTerm = useCallback((term: string): boolean => {
    const cleanTerm = term.toLowerCase().trim();
    if (cleanTerm && !searchTerms.includes(cleanTerm)) {
      setSearchTerms(prev => [...prev, cleanTerm]);
      return true; // Success
    }
    return false; // Failed (empty or duplicate)
  }, [searchTerms]);

  const removeSearchTerm = useCallback((termToRemove: string) => {
    setSearchTerms(prev => prev.filter(term => term !== termToRemove));
  }, []);

  const clearAllTerms = useCallback(() => {
    setSearchTerms([]);
  }, []);

  const loadMore = useCallback(() => {
    if (searchState.pagination?.hasMore && !searchState.loading) {
      const nextPage = searchState.pagination.page + 1;
      fetchAdvocates(searchTerms, debouncedInput, nextPage);
    }
  }, [searchState.pagination, searchState.loading, searchTerms, debouncedInput, fetchAdvocates]);

  return {
    searchTerms,
    currentInput,
    setCurrentInput,
    addSearchTerm,
    removeSearchTerm,
    clearAllTerms,
    advocates: searchState.advocates,
    loading: searchState.loading,
    error: searchState.error,
    pagination: searchState.pagination,
    loadMore,
    fetchAdvocates
  };
}