import { pgTable, uuid, varchar, text, boolean, integer, timestamp } from "drizzle-orm/pg-core";
import { rt } from "./hierarchy";
import { warga } from "./demographics";
import { user } from "./auth";

export const template_surat = pgTable("template_surat", {
  id: uuid("id").defaultRandom().primaryKey(),
  kode: varchar("kode", { length: 10 }).notNull().unique(),
  nama: varchar("nama", { length: 100 }).notNull(),
  body_template: text("body_template").notNull(),
  masa_berlaku_hari: integer("masa_berlaku_hari").default(30),
  is_active: boolean("is_active").default(true),
  created_at: timestamp("created_at", { withTimezone: true }).defaultNow(),
  updated_at: timestamp("updated_at", { withTimezone: true }).defaultNow(),
});

export const surat = pgTable("surat", {
  id: uuid("id").defaultRandom().primaryKey(),
  nomor_surat: varchar("nomor_surat", { length: 50 }).unique(),
  template_id: uuid("template_id").references(() => template_surat.id).notNull(),
  warga_id: uuid("warga_id").references(() => warga.id).notNull(),
  rt_id: uuid("rt_id").references(() => rt.id).notNull(),
  keperluan: text("keperluan"),
  status: varchar("status", { length: 30 }).default("DRAFT").notNull(),
  qr_token: uuid("qr_token").unique(),
  rendered_body: text("rendered_body"),
  diterbitkan_pada: timestamp("diterbitkan_pada", { withTimezone: true }),
  berlaku_sampai: timestamp("berlaku_sampai", { withTimezone: true }),
  created_at: timestamp("created_at", { withTimezone: true }).defaultNow(),
  updated_at: timestamp("updated_at", { withTimezone: true }).defaultNow(),
});

export const log_approval_surat = pgTable("log_approval_surat", {
  id: uuid("id").defaultRandom().primaryKey(),
  surat_id: uuid("surat_id").references(() => surat.id).notNull(),
  aksi: varchar("aksi", { length: 20 }).notNull(),
  dari_status: varchar("dari_status", { length: 30 }).notNull(),
  ke_status: varchar("ke_status", { length: 30 }).notNull(),
  dilakukan_oleh: text("dilakukan_oleh").references(() => user.id).notNull(),
  catatan: text("catatan"),
  dilakukan_pada: timestamp("dilakukan_pada", { withTimezone: true }).defaultNow(),
});
