"use client";

interface SearchFiltersProps {
  searchTerms: string[];
  onRemoveTerm: (term: string) => void;
}

export default function SearchFilters({ searchTerms, onRemoveTerm }: SearchFiltersProps) {
  if (searchTerms.length === 0) {
    return null;
  }

  return (
    <div className="mb-4">
      <span className="text-sm text-gray-600 mb-2 block">Active filters:</span>
      <div className="flex flex-wrap gap-2">
        {searchTerms.map((term) => (
          <span
            key={term}
            className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-sm font-medium bg-blue-100 text-blue-800"
          >
            {term}
            <button
              onClick={() => onRemoveTerm(term)}
              className="ml-1 hover:bg-blue-200 rounded-full p-0.5 transition-colors"
              aria-label={`Remove filter: ${term}`}
            >
              <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </span>
        ))}
      </div>
    </div>
  );
}