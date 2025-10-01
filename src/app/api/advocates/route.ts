import db from "../../../db";
import { advocates } from "../../../db/schema";

export async function GET() {
  try{
    const data = await db.select().from(advocates);
    return Response.json({ data });
  }catch(error){

    console.error("Database error:", error);
    const {advocateData} = await import("../../../db/seed/advocates");
    return Response.json({ data: advocateData });
  }
}
