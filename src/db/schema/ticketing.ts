import { pgTable, uuid, varchar, text, boolean, timestamp } from "drizzle-orm/pg-core";
import { rt } from "./hierarchy";
import { warga } from "./demographics";
import { user } from "./auth";

export const laporan = pgTable("laporan", {
  id: uuid("id").defaultRandom().primaryKey(),
  nomor_tiket: varchar("nomor_tiket", { length: 20 }).notNull().unique(),
  rt_id: uuid("rt_id").references(() => rt.id).notNull(),
  dilaporkan_oleh: uuid("dilaporkan_oleh").references(() => warga.id).notNull(),
  judul: varchar("judul", { length: 200 }).notNull(),
  deskripsi: text("deskripsi").notNull(),
  kategori: varchar("kategori", { length: 30 }).notNull(),
  status: varchar("status", { length: 20 }).default("OPEN"),
  ditangani_oleh: text("ditangani_oleh").references(() => user.id),
  foto_url: varchar("foto_url", { length: 500 }),
  catatan_resolusi: text("catatan_resolusi"),
  diselesaikan_pada: timestamp("diselesaikan_pada", { withTimezone: true }),
  batas_sla: timestamp("batas_sla", { withTimezone: true }),
  created_at: timestamp("created_at", { withTimezone: true }).defaultNow(),
  updated_at: timestamp("updated_at", { withTimezone: true }).defaultNow(),
});

export const pengumuman = pgTable("pengumuman", {
  id: uuid("id").defaultRandom().primaryKey(),
  rt_id: uuid("rt_id").references(() => rt.id),
  dibuat_oleh: text("dibuat_oleh").references(() => user.id).notNull(),
  judul: varchar("judul", { length: 200 }).notNull(),
  isi: text("isi").notNull(),
  kategori: varchar("kategori", { length: 30 }).notNull(),
  is_pinned: boolean("is_pinned").default(false),
  tayang_pada: timestamp("tayang_pada", { withTimezone: true }).defaultNow(),
  kadaluarsa_pada: timestamp("kadaluarsa_pada", { withTimezone: true }),
  created_at: timestamp("created_at", { withTimezone: true }).defaultNow(),
  updated_at: timestamp("updated_at", { withTimezone: true }).defaultNow(),
});
