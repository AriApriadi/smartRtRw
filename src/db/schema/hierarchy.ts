import { pgTable, uuid, varchar, timestamp } from "drizzle-orm/pg-core";

export const rw = pgTable("rw", {
  id: uuid("id").defaultRandom().primaryKey(),
  nomor_rw: varchar("nomor_rw", { length: 5 }).notNull().unique(),
  nama: varchar("nama", { length: 100 }).notNull(),
  kelurahan: varchar("kelurahan", { length: 100 }).notNull(),
  kecamatan: varchar("kecamatan", { length: 100 }).notNull(),
  kota: varchar("kota", { length: 100 }).notNull(),
  provinsi: varchar("provinsi", { length: 100 }).notNull(),
  created_at: timestamp("created_at", { withTimezone: true }).defaultNow(),
  updated_at: timestamp("updated_at", { withTimezone: true }).defaultNow(),
});

export const rt = pgTable("rt", {
  id: uuid("id").defaultRandom().primaryKey(),
  rw_id: uuid("rw_id")
    .references(() => rw.id)
    .notNull(),
  nomor_rt: varchar("nomor_rt", { length: 5 }).notNull(),
  nama: varchar("nama", { length: 100 }),
  created_at: timestamp("created_at", { withTimezone: true }).defaultNow(),
  updated_at: timestamp("updated_at", { withTimezone: true }).defaultNow(),
});
