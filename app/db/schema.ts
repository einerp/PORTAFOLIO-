import {
  mysqlTable,
  serial,
  varchar,
  longtext,
  boolean,
  timestamp,
} from "drizzle-orm/mysql-core";

export const cvs = mysqlTable("cvs", {
  id: serial("id").primaryKey(),
  title: varchar("title", { length: 255 }).notNull(),
  fileName: varchar("file_name", { length: 255 }).notNull(),
  fileType: varchar("file_type", { length: 100 }).notNull().default("application/pdf"),
  fileData: longtext("file_data").notNull(),
  isActive: boolean("is_active").notNull().default(true),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export type CV = typeof cvs.$inferSelect;
export type InsertCV = typeof cvs.$inferInsert;
