"use client";

import { useState } from "react";
import { Advocate } from "../db/schema";
import SearchInput from "./components/SearchInput";
import AdvocateResultsTable from "./components/AdvocateResultsTable";

export default function Home() {
  const [advocates, setAdvocates] = useState<Advocate[]>([]);
  const [loading, setLoading] = useState(true); // Start with loading true
  const [error, setError] = useState<string | null>(null);

  const handleSearchResults = (searchAdvocates: Advocate[], searchLoading: boolean, searchError: string | null) => {
    setAdvocates(searchAdvocates);
    setLoading(searchLoading);
    setError(searchError);
  };

  return (
    <main className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SearchInput onResults={handleSearchResults} />
        
        {loading && (
          <div className="bg-white rounded-lg shadow-md p-8 text-center mb-6">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600 mx-auto"></div>
            <p className="mt-4 text-gray-600">Loading advocates...</p>
          </div>
        )}
        
        {error && (
          <div className="bg-white rounded-lg shadow-md p-8 text-center mb-6">
            <div className="text-red-600 mb-4">
              <svg className="mx-auto h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.728-.833-2.498 0L4.316 16.5c-.77.833.192 2.5 1.732 2.5z" />
              </svg>
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">Error Loading Advocates</h3>
            <p className="text-gray-600">{error}</p>
          </div>
        )}
        
        {!loading && !error && <AdvocateResultsTable advocates={advocates} />}
      </div>
    </main>
  );
}
