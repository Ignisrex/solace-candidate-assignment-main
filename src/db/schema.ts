import { pgTable, serial, text, timestamp, varchar, jsonb, integer } from "drizzle-orm/pg-core";

export const advocates = pgTable("advocates", {
  id: serial("id").primaryKey(),
  firstName: varchar("first_name", { length: 100 }).notNull(),
  lastName: text("last_name").notNull(),
  phoneNumber: varchar("phone_number", { length: 20 }),
  city: text("city").notNull(),
  degree: text("degree").notNull(),
  specialties: jsonb("specialties").$type<string[]>().default([]).notNull(),
  yearsOfExperience: integer("years_of_experience"),
  createdAt: timestamp("created_at").defaultNow(),
});

export type Advocate = typeof advocates.$inferSelect;
export type NewAdvocate = typeof advocates.$inferInsert;
