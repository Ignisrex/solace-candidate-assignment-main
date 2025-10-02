import db from "../../../db";
import { advocates } from "../../../db/schema";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    
    // Extract search parameters
    const searchTerms = searchParams.getAll('terms'); // Array of search terms
    const page = parseInt(searchParams.get('page') || '1');
    const limit = parseInt(searchParams.get('limit') || '200');
    const offset = (page - 1) * limit;
    
    // TODO: I would ideally do filtering at the DB level, but given the complexity of AND logic across multiple fields,
    // and the limitations of the current ORM setup, I'll implement client-side filtering as a fallback.
    const allData = await db.select().from(advocates);
    
    let filteredData;
    if (searchTerms.length > 0) {
      // Apply client-side filtering if database query fails
      filteredData = allData.filter(advocate => {
        return searchTerms.every(term => {
          const searchTerm = term.toLowerCase();
          
          const nameMatch = 
            advocate.firstName?.toLowerCase().includes(searchTerm) ||
            advocate.lastName?.toLowerCase().includes(searchTerm);
            
          
          const fieldMatch = 
            advocate.city?.toLowerCase().includes(searchTerm) ||
            advocate.degree?.toLowerCase().includes(searchTerm);
            
           
          const specialtyMatch = advocate.specialties?.some(
            specialty => specialty.toLowerCase().includes(searchTerm)
          );
          
          return nameMatch || fieldMatch || specialtyMatch;
        });
      });
    } else {
      filteredData = allData;
    }
    
    
    const paginatedData = filteredData.slice(offset, offset + limit);
    
    return Response.json({ 
      data: paginatedData,
      pagination: {
        page,
        limit,
        total: filteredData.length,
        hasMore: (page * limit) < filteredData.length
      }
    });
  } catch (error) {
    console.error("Database error:", error);
    const { advocateData } = await import("../../../db/seed/advocates");
    
    // Fallback for seed data
    const page = 1;
    const limit = 200;
    
    return Response.json({ 
      data: advocateData.slice(0, limit),
      pagination: {
        page,
        limit,
        total: advocateData.length,
        hasMore: advocateData.length > limit
      }
    });
  }
}
