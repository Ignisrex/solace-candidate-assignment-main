"use client";

import { useState } from "react";

interface SpecialtyTagsProps {
  specialties: string[];
  initialShowCount?: number;
}

export default function SpecialtyTags({ specialties, initialShowCount = 2 }: SpecialtyTagsProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  
  const hasMore = specialties.length > initialShowCount;
  const displayedSpecialties = isExpanded ? specialties : specialties.slice(0, initialShowCount);
  const remainingCount = specialties.length - initialShowCount;

  return (
    <div className="flex flex-wrap gap-1 max-w-xs">
      {displayedSpecialties.map((specialty, idx) => (
        <span
          key={idx}
          className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-purple-100 text-purple-800"
        >
          {specialty}
        </span>
      ))}
      
      {hasMore && (
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-600 hover:bg-gray-200 transition-colors cursor-pointer"
        >
          {isExpanded ? (
            <>Show less</>
          ) : (
            <>+{remainingCount} more</>
          )}
        </button>
      )}
    </div>
  );
}