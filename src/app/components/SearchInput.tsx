"use client";

import { useState } from "react";

interface SearchInputProps {
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onReset: () => void;
}

export default function SearchInput({ onChange, onReset }: SearchInputProps) {
  const [searchTerm, setSearchTerm] = useState("");

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(e.target.value);
    onChange(e);
  };

  const handleReset = () => {
    setSearchTerm("");
    onReset();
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
            Searching for: <span className="font-semibold text-purple-600">{searchTerm}</span>
          </span>
        </div>
        <div className="flex gap-4 items-center">
          <input
            id="search"
            type="text"
            value={searchTerm}
            className="flex-1 px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-purple-500 focus:border-purple-500 outline-none"
            placeholder="Search by name, city, degree, specialties, or experience..."
            onChange={handleInputChange}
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