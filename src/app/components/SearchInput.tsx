"use client";

import { useState, useEffect } from "react";
import SearchFilters from "./SearchFilters";
import { useAdvocateSearch } from "../hooks/useAdvocateSearch";
import { Advocate } from "../../db/schema";

interface SearchInputProps {
  onResults: (advocates: Advocate[], loading: boolean, error: string | null) => void;
}

export default function SearchInput({ 
  onResults
}: SearchInputProps) {
  const [currentInput, setCurrentInput] = useState("");
  
  const {
    searchTerms,
    setCurrentInput: setHookCurrentInput,
    addSearchTerm,
    removeSearchTerm,
    clearAllTerms,
    advocates,
    loading,
    error
  } = useAdvocateSearch();

  
  useEffect(() => {
    setHookCurrentInput(currentInput);
  }, [currentInput, setHookCurrentInput]);

  
  useEffect(() => {
    onResults(advocates, loading, error);
  }, [advocates, loading, error, onResults]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setCurrentInput(value);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      const success = addSearchTerm(currentInput);
      if (success) {
        setCurrentInput(""); 
      }
    }
  };

  const handleReset = () => {
    setCurrentInput(""); 
    clearAllTerms(); 
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6 mb-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-6">Solace Advocates</h1>
      
      <div className="mb-6">
        <label htmlFor="search" className="block text-sm font-medium text-gray-700 mb-2">
          Search Advocates
        </label>
        <div className="mb-4">
          <span className="text-sm text-gray-600">
            Searching for: <span className="font-semibold text-purple-600">{currentInput}</span>
          </span>
        </div>
        
        <SearchFilters searchTerms={searchTerms} onRemoveTerm={removeSearchTerm} />
        
        <div className="flex gap-4 items-center">
          <input
            id="search"
            type="text"
            value={currentInput}
            className="flex-1 px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-purple-500 focus:border-purple-500 outline-none"
            placeholder="Search by name, city, degree, specialties, or experience... (Press Enter to save as filter)"
            onChange={handleInputChange}
            onKeyDown={handleKeyDown}
          />
          <button
            onClick={handleReset}
            className="px-6 py-2 bg-purple-600 text-white rounded-md hover:bg-purple-700 transition-colors"
          >
            Reset Search
          </button>
        </div>
      </div>
    </div>
  );
}