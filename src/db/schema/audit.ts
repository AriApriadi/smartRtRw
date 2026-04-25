import { pgTable, uuid, varchar, jsonb, timestamp, text } from "drizzle-orm/pg-core";
import { user } from "./auth";

export const audit_log = pgTable("audit_log", {
  id: uuid("id").defaultRandom().primaryKey(),
  user_id: text("user_id").references(() => user.id),
  aksi: varchar("aksi", { length: 20 }).notNull(),
  tipe_entitas: varchar("tipe_entitas", { length: 50 }).notNull(),
  entitas_id: uuid("entitas_id"),
  nilai_lama: jsonb("nilai_lama"),
  nilai_baru: jsonb("nilai_baru"),
  ip_address: varchar("ip_address", { length: 45 }),
  created_at: timestamp("created_at", { withTimezone: true }).defaultNow(),
});
