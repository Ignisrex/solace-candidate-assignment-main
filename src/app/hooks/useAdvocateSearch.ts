import { useState, useMemo, useCallback } from "react";
import { Advocate } from "../../db/schema";
import { filterAdvocatesByTerms } from "../utils/filterAdvocates";

export function useAdvocateSearch(advocates: Advocate[]) {
  const [searchTerms, setSearchTerms] = useState<string[]>([]);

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

  // Filter advocates by both saved terms AND current input
  const filteredAdvocates = useMemo(() => {
    const allTerms = [...searchTerms];
    return filterAdvocatesByTerms(advocates, allTerms);
  }, [advocates, searchTerms]);

  return {
    searchTerms,
    addSearchTerm,
    removeSearchTerm,
    clearAllTerms,
    filteredAdvocates
  };
}