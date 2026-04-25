import { pgTable, uuid, varchar, text, boolean, decimal, date, timestamp } from "drizzle-orm/pg-core";
import { rt } from "./hierarchy";
import { kartu_keluarga } from "./demographics";
import { user } from "./auth";

export const jenis_iuran = pgTable("jenis_iuran", {
  id: uuid("id").defaultRandom().primaryKey(),
  rt_id: uuid("rt_id").references(() => rt.id).notNull(),
  nama: varchar("nama", { length: 50 }).notNull(),
  nominal: decimal("nominal", { precision: 12, scale: 2 }).notNull(),
  is_active: boolean("is_active").default(true),
  created_at: timestamp("created_at", { withTimezone: true }).defaultNow(),
  updated_at: timestamp("updated_at", { withTimezone: true }).defaultNow(),
});

export const tagihan = pgTable("tagihan", {
  id: uuid("id").defaultRandom().primaryKey(),
  kartu_keluarga_id: uuid("kartu_keluarga_id").references(() => kartu_keluarga.id).notNull(),
  jenis_iuran_id: uuid("jenis_iuran_id").references(() => jenis_iuran.id).notNull(),
  bulan_tagihan: date("bulan_tagihan").notNull(),
  nominal: decimal("nominal", { precision: 12, scale: 2 }).notNull(),
  status: varchar("status", { length: 15 }).default("BELUM_BAYAR"),
  created_at: timestamp("created_at", { withTimezone: true }).defaultNow(),
  updated_at: timestamp("updated_at", { withTimezone: true }).defaultNow(),
});

export const pembayaran = pgTable("pembayaran", {
  id: uuid("id").defaultRandom().primaryKey(),
  tagihan_id: uuid("tagihan_id").references(() => tagihan.id).notNull(),
  jumlah_bayar: decimal("jumlah_bayar", { precision: 12, scale: 2 }).notNull(),
  tanggal_bayar: date("tanggal_bayar").notNull(),
  metode: varchar("metode", { length: 20 }).default("TUNAI"),
  diterima_oleh: text("diterima_oleh").references(() => user.id).notNull(),
  catatan: varchar("catatan", { length: 255 }),
  created_at: timestamp("created_at", { withTimezone: true }).defaultNow(),
});

export const buku_kas = pgTable("buku_kas", {
  id: uuid("id").defaultRandom().primaryKey(),
  rt_id: uuid("rt_id").references(() => rt.id).notNull(),
  tanggal_transaksi: date("tanggal_transaksi").notNull(),
  tipe: varchar("tipe", { length: 12 }).notNull(),
  kategori: varchar("kategori", { length: 30 }).notNull(),
  deskripsi: varchar("deskripsi", { length: 255 }).notNull(),
  nominal: decimal("nominal", { precision: 12, scale: 2 }).notNull(),
  saldo_berjalan: decimal("saldo_berjalan", { precision: 12, scale: 2 }).notNull(),
  referensi_id: uuid("referensi_id"),
  lampiran_path: varchar("lampiran_path", { length: 500 }),
  dicatat_oleh: text("dicatat_oleh").references(() => user.id).notNull(),
  created_at: timestamp("created_at", { withTimezone: true }).defaultNow(),
});
