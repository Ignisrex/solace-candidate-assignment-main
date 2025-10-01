import { Advocate } from "../../db/schema";

/**
 * Filters advocates based on search terms using AND logic
 * All terms must be found somewhere in the advocate's data
 */
export function filterAdvocatesByTerms(
  advocates: Advocate[],
  searchTerms: string[]
): Advocate[] {
  if (searchTerms.length === 0) {
    return advocates;
  }

  return advocates.filter((advocate) => {
    // Each term must be found somewhere in the advocate's data
    return searchTerms.every((term) => {
      return (
        advocate.firstName?.toLowerCase().includes(term) ||
        advocate.lastName?.toLowerCase().includes(term) ||
        advocate.city?.toLowerCase().includes(term) ||
        advocate.degree?.toLowerCase().includes(term) ||
        advocate.specialties?.some(specialty => specialty.toLowerCase().includes(term)) ||
        advocate.yearsOfExperience?.toString().includes(term)
      );
    });
  });
}