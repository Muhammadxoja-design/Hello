import { sql } from "drizzle-orm";
import { sqliteTable, text, integer } from "drizzle-orm/sqlite-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const people = sqliteTable("people", {
  id: integer("id").primaryKey(),
  full_name: text("full_name").notNull(),
  birth_date: text("birth_date").notNull(), // SQLite doesn't have native date type
  gender: text("gender").notNull(),
  nationality: text("nationality").notNull(),
  citizenship: text("citizenship").notNull(),
  pinfl: text("pinfl").notNull(),
  document_type: text("document_type").notNull(),
  document_series: text("document_series").notNull(),
  document_number: text("document_number").notNull(),
  issued_by: text("issued_by").notNull(),
  organization: text("organization").notNull(),
  inn: text("inn").notNull(),
  org_region: text("org_region").notNull(),
  org_district: text("org_district").notNull(),
  class: text("class").notNull(),
});

export const insertPersonSchema = createInsertSchema(people);

export type InsertPerson = z.infer<typeof insertPersonSchema>;
export type Person = typeof people.$inferSelect;

// Statistics type for dashboard
export type SchoolStats = {
  totalStudents: number;
  totalClasses: number;
  totalTeachers: number;
  graduates: number;
};
