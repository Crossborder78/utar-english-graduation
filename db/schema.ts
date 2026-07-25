import { sql } from "drizzle-orm";
import { integer, primaryKey, sqliteTable, text } from "drizzle-orm/sqlite-core";

export const users = sqliteTable("users", {
  username: text("username").primaryKey(),
  passwordHash: text("password_hash").notNull(),
  passwordSalt: text("password_salt").notNull(),
  forcePasswordChange: integer("force_password_change", {
    mode: "boolean",
  })
    .notNull()
    .default(true),
  passwordVersion: integer("password_version").notNull().default(1),
  updatedAt: text("updated_at").notNull().default(sql`CURRENT_TIMESTAMP`),
});

export const learningProgress = sqliteTable(
  "learning_progress",
  {
    username: text("username")
      .notNull()
      .references(() => users.username, { onDelete: "cascade" }),
    itemId: text("item_id").notNull(),
    completed: integer("completed", { mode: "boolean" }).notNull().default(false),
    score: integer("score"),
    updatedAt: text("updated_at").notNull().default(sql`CURRENT_TIMESTAMP`),
  },
  (table) => [
    primaryKey({
      columns: [table.username, table.itemId],
    }),
  ],
);
