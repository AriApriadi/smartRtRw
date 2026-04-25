import { pgTable, uuid, varchar, text, boolean, timestamp, date } from "drizzle-orm/pg-core";
import { rt } from "./hierarchy";
import { user } from "./auth";

export const kartu_keluarga = pgTable("kartu_keluarga", {
  id: uuid("id").defaultRandom().primaryKey(),
  nomor_kk: varchar("nomor_kk", { length: 128 }).notNull().unique(), // encrypted
  rt_id: uuid("rt_id").references(() => rt.id).notNull(),
  kepala_keluarga_id: uuid("kepala_keluarga_id"), // self-referential or reference to warga
  alamat: text("alamat").notNull(),
  blok_nomor: varchar("blok_nomor", { length: 50 }),
  kode_pos: varchar("kode_pos", { length: 10 }),
  is_active: boolean("is_active").default(true),
  created_at: timestamp("created_at", { withTimezone: true }).defaultNow(),
  updated_at: timestamp("updated_at", { withTimezone: true }).defaultNow(),
});

export const warga = pgTable("warga", {
  id: uuid("id").defaultRandom().primaryKey(),
  kartu_keluarga_id: uuid("kartu_keluarga_id").references(() => kartu_keluarga.id), // Nullable for pendatang
  rt_id: uuid("rt_id").references(() => rt.id), // Add rt_id directly to warga
  nik: varchar("nik", { length: 128 }).notNull().unique(), // encrypted
  nama_lengkap: varchar("nama_lengkap", { length: 255 }).notNull(),
  tempat_lahir: varchar("tempat_lahir", { length: 100 }).notNull(),
  tanggal_lahir: date("tanggal_lahir").notNull(),
  jenis_kelamin: varchar("jenis_kelamin", { length: 1 }).notNull(), // L/P
  agama: varchar("agama", { length: 20 }).notNull(),
  pekerjaan: varchar("pekerjaan", { length: 100 }),
  golongan_darah: varchar("golongan_darah", { length: 3 }),
  status_perkawinan: varchar("status_perkawinan", { length: 20 }).notNull(),
  pendidikan_terakhir: varchar("pendidikan_terakhir", { length: 30 }),
  kewarganegaraan: varchar("kewarganegaraan", { length: 5 }).default("WNI"),
  hubungan_keluarga: varchar("hubungan_keluarga", { length: 30 }).notNull(),
  no_telepon: varchar("no_telepon", { length: 128 }), // encrypted
  status_domisili: varchar("status_domisili", { length: 20 }).default("TETAP").notNull(),
  is_active: boolean("is_active").default(true),
  foto_url: varchar("foto_url", { length: 500 }),
  created_at: timestamp("created_at", { withTimezone: true }).defaultNow(),
  updated_at: timestamp("updated_at", { withTimezone: true }).defaultNow(),
});

export const log_status_domisili = pgTable("log_status_domisili", {
  id: uuid("id").defaultRandom().primaryKey(),
  warga_id: uuid("warga_id").references(() => warga.id).notNull(),
  status_lama: varchar("status_lama", { length: 20 }).notNull(),
  status_baru: varchar("status_baru", { length: 20 }).notNull(),
  diubah_oleh: text("diubah_oleh").references(() => user.id).notNull(),
  catatan: text("catatan"),
  diubah_pada: timestamp("diubah_pada", { withTimezone: true }).defaultNow(),
});
