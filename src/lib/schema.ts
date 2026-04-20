import { relations } from "drizzle-orm"
import {
  boolean,
  decimal,
  index,
  integer,
  pgEnum,
  pgTable,
  text,
  timestamp,
} from "drizzle-orm/pg-core"
import { user } from "./auth-schema"

// ─── Enums ────────────────────────────────────────────────────────────────────

export const statusPengajuanEnum = pgEnum("status_pengajuan", [
  "menunggu",
  "disetujui",
  "ditolak",
])

export const statusPembangunanEnum = pgEnum("status_pembangunan", [
  "perencanaan",
  "berjalan",
  "selesai",
  "ditunda",
])

export const statusPembayaranEnum = pgEnum("status_pembayaran", [
  "menunggu",
  "berhasil",
  "gagal",
  "kadaluarsa",
])

export const jenisKelaminEnum = pgEnum("jenis_kelamin", [
  "laki_laki",
  "perempuan",
])

export const hubunganKeluargaEnum = pgEnum("hubungan_keluarga", [
  "kepala_keluarga",
  "istri",
  "anak",
  "orang_tua",
  "mertua",
  "menantu",
  "cucu",
  "lainnya",
])

// ─── Profil Desa ──────────────────────────────────────────────────────────────

export const profilDesa = pgTable("profil_desa", {
  id: text("id").primaryKey(),
  namaDesa: text("nama_desa").notNull(),
  kecamatan: text("kecamatan").notNull(),
  kabupaten: text("kabupaten").notNull(),
  provinsi: text("provinsi").notNull(),
  kodePos: text("kode_pos"),
  alamatKantor: text("alamat_kantor"),
  namaKepala: text("nama_kepala").notNull(),
  nomorTelpon: text("nomor_telpon"),
  email: text("email"),
  website: text("website"),
  visi: text("visi"),
  misi: text("misi"),
  logo: text("logo"), // URL gambar
  foto: text("foto"), // URL foto kantor desa
  luasWilayah: text("luas_wilayah"),
  jumlahDusun: integer("jumlah_dusun").default(0),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at")
    .defaultNow()
    .$onUpdate(() => new Date())
    .notNull(),
})

// ─── Kepala Rumah ─────────────────────────────────────────────────────────────

export const kepalaRumah = pgTable(
  "kepala_rumah",
  {
    id: text("id").primaryKey(),
    userId: text("user_id")
      .notNull()
      .unique()
      .references(() => user.id, { onDelete: "cascade" }),
    nik: text("nik").notNull().unique(),
    namaLengkap: text("nama_lengkap").notNull(),
    jenisKelamin: jenisKelaminEnum("jenis_kelamin").notNull(),
    tempatLahir: text("tempat_lahir").notNull(),
    tanggalLahir: timestamp("tanggal_lahir").notNull(),
    alamat: text("alamat").notNull(),
    rt: text("rt"),
    rw: text("rw"),
    dusun: text("dusun"),
    nomorHp: text("nomor_hp").notNull(),
    pekerjaan: text("pekerjaan").notNull(),
    pendidikanTerakhir: text("pendidikan_terakhir"),
    foto: text("foto"), // URL foto profil / KTP
    isAktif: boolean("is_aktif").default(true).notNull(),
    createdAt: timestamp("created_at").defaultNow().notNull(),
    updatedAt: timestamp("updated_at")
      .defaultNow()
      .$onUpdate(() => new Date())
      .notNull(),
  },
  (table) => [
    index("kepala_rumah_userId_idx").on(table.userId),
    index("kepala_rumah_nik_idx").on(table.nik),
  ]
)

// ─── Anggota Keluarga ─────────────────────────────────────────────────────────

export const anggotaKeluarga = pgTable(
  "anggota_keluarga",
  {
    id: text("id").primaryKey(),
    kepalaRumahId: text("kepala_rumah_id")
      .notNull()
      .references(() => kepalaRumah.id, { onDelete: "cascade" }),
    nik: text("nik").notNull().unique(),
    namaLengkap: text("nama_lengkap").notNull(),
    jenisKelamin: jenisKelaminEnum("jenis_kelamin").notNull(),
    tempatLahir: text("tempat_lahir").notNull(),
    tanggalLahir: timestamp("tanggal_lahir").notNull(),
    hubunganKeluarga: hubunganKeluargaEnum("hubungan_keluarga").notNull(),
    pendidikanTerakhir: text("pendidikan_terakhir"),
    pekerjaan: text("pekerjaan"),
    statusPerkawinan: text("status_perkawinan"),
    foto: text("foto"),
    createdAt: timestamp("created_at").defaultNow().notNull(),
    updatedAt: timestamp("updated_at")
      .defaultNow()
      .$onUpdate(() => new Date())
      .notNull(),
  },
  (table) => [
    index("anggota_keluarga_kepalaRumahId_idx").on(table.kepalaRumahId),
    index("anggota_keluarga_nik_idx").on(table.nik),
  ]
)

// ─── Program Bansos ───────────────────────────────────────────────────────────

export const programBansos = pgTable(
  "program_bansos",
  {
    id: text("id").primaryKey(),
    nama: text("nama").notNull(),
    deskripsi: text("deskripsi"),
    jenis: text("jenis").notNull(), // bebas input: PKH, BPNT, BLT, dll
    anggaran: decimal("anggaran", { precision: 15, scale: 2 }),
    kuota: integer("kuota"), // null = tidak terbatas
    tanggalMulai: timestamp("tanggal_mulai").notNull(),
    tanggalSelesai: timestamp("tanggal_selesai"),
    isAktif: boolean("is_aktif").default(true).notNull(),
    createdBy: text("created_by")
      .notNull()
      .references(() => user.id),
    createdAt: timestamp("created_at").defaultNow().notNull(),
    updatedAt: timestamp("updated_at")
      .defaultNow()
      .$onUpdate(() => new Date())
      .notNull(),
  },
  (table) => [
    index("program_bansos_isAktif_idx").on(table.isAktif),
    index("program_bansos_createdBy_idx").on(table.createdBy),
  ]
)

// ─── Pengajuan Bansos ─────────────────────────────────────────────────────────

export const pengajuanBansos = pgTable(
  "pengajuan_bansos",
  {
    id: text("id").primaryKey(),
    programId: text("program_id")
      .notNull()
      .references(() => programBansos.id, { onDelete: "cascade" }),
    kepalaRumahId: text("kepala_rumah_id")
      .notNull()
      .references(() => kepalaRumah.id, { onDelete: "cascade" }),
    status: statusPengajuanEnum("status").default("menunggu").notNull(),
    alasanPengajuan: text("alasan_pengajuan"),
    catatanAdmin: text("catatan_admin"), // catatan approve/reject dari KD
    tanggalPengajuan: timestamp("tanggal_pengajuan").defaultNow().notNull(),
    tanggalDiproses: timestamp("tanggal_diproses"),
    diprosesByUserId: text("diproses_by_user_id").references(() => user.id),
    createdAt: timestamp("created_at").defaultNow().notNull(),
    updatedAt: timestamp("updated_at")
      .defaultNow()
      .$onUpdate(() => new Date())
      .notNull(),
  },
  (table) => [
    index("pengajuan_bansos_programId_idx").on(table.programId),
    index("pengajuan_bansos_kepalaRumahId_idx").on(table.kepalaRumahId),
    index("pengajuan_bansos_status_idx").on(table.status),
  ]
)

// ─── Pembangunan Desa ─────────────────────────────────────────────────────────

export const pembangunanDesa = pgTable(
  "pembangunan_desa",
  {
    id: text("id").primaryKey(),
    nama: text("nama").notNull(),
    deskripsi: text("deskripsi"),
    lokasi: text("lokasi"),
    anggaran: decimal("anggaran", { precision: 15, scale: 2 }),
    realisasiAnggaran: decimal("realisasi_anggaran", {
      precision: 15,
      scale: 2,
    }),
    status: statusPembangunanEnum("status").default("perencanaan").notNull(),
    tanggalMulai: timestamp("tanggal_mulai"),
    tanggalSelesai: timestamp("tanggal_selesai"),
    persentaseProgress: integer("persentase_progress").default(0), // 0-100
    createdBy: text("created_by")
      .notNull()
      .references(() => user.id),
    createdAt: timestamp("created_at").defaultNow().notNull(),
    updatedAt: timestamp("updated_at")
      .defaultNow()
      .$onUpdate(() => new Date())
      .notNull(),
  },
  (table) => [
    index("pembangunan_desa_status_idx").on(table.status),
    index("pembangunan_desa_createdBy_idx").on(table.createdBy),
  ]
)

// ─── Foto Progress Pembangunan ────────────────────────────────────────────────

export const fotoPembangunan = pgTable(
  "foto_pembangunan",
  {
    id: text("id").primaryKey(),
    pembangunanId: text("pembangunan_id")
      .notNull()
      .references(() => pembangunanDesa.id, { onDelete: "cascade" }),
    url: text("url").notNull(), // URL foto dari Cloudflare R2
    keterangan: text("keterangan"),
    uploadedBy: text("uploaded_by")
      .notNull()
      .references(() => user.id),
    createdAt: timestamp("created_at").defaultNow().notNull(),
  },
  (table) => [
    index("foto_pembangunan_pembangunanId_idx").on(table.pembangunanId),
  ]
)

// ─── Event Desa ───────────────────────────────────────────────────────────────

export const eventDesa = pgTable(
  "event_desa",
  {
    id: text("id").primaryKey(),
    nama: text("nama").notNull(),
    deskripsi: text("deskripsi"),
    lokasi: text("lokasi").notNull(),
    tanggalMulai: timestamp("tanggal_mulai").notNull(),
    tanggalSelesai: timestamp("tanggal_selesai"),
    poster: text("poster"), // URL poster event
    isBerbayar: boolean("is_berbayar").default(false).notNull(),
    hargaTiket: decimal("harga_tiket", { precision: 10, scale: 2 }).default(
      "0"
    ),
    kuotaPeserta: integer("kuota_peserta"), // null = tidak terbatas
    isPublished: boolean("is_published").default(false).notNull(),
    createdBy: text("created_by")
      .notNull()
      .references(() => user.id),
    createdAt: timestamp("created_at").defaultNow().notNull(),
    updatedAt: timestamp("updated_at")
      .defaultNow()
      .$onUpdate(() => new Date())
      .notNull(),
  },
  (table) => [
    index("event_desa_tanggalMulai_idx").on(table.tanggalMulai),
    index("event_desa_isPublished_idx").on(table.isPublished),
    index("event_desa_createdBy_idx").on(table.createdBy),
  ]
)

// ─── Peserta Event ────────────────────────────────────────────────────────────

export const pesertaEvent = pgTable(
  "peserta_event",
  {
    id: text("id").primaryKey(),
    eventId: text("event_id")
      .notNull()
      .references(() => eventDesa.id, { onDelete: "cascade" }),
    kepalaRumahId: text("kepala_rumah_id")
      .notNull()
      .references(() => kepalaRumah.id, { onDelete: "cascade" }),
    jumlahTiket: integer("jumlah_tiket").default(1).notNull(),
    statusPembayaran: statusPembayaranEnum("status_pembayaran")
      .default("menunggu")
      .notNull(),
    createdAt: timestamp("created_at").defaultNow().notNull(),
    updatedAt: timestamp("updated_at")
      .defaultNow()
      .$onUpdate(() => new Date())
      .notNull(),
  },
  (table) => [
    index("peserta_event_eventId_idx").on(table.eventId),
    index("peserta_event_kepalaRumahId_idx").on(table.kepalaRumahId),
  ]
)

// ─── Pembayaran Event (Midtrans) ──────────────────────────────────────────────

export const pembayaranEvent = pgTable(
  "pembayaran_event",
  {
    id: text("id").primaryKey(),
    pesertaEventId: text("peserta_event_id")
      .notNull()
      .references(() => pesertaEvent.id, { onDelete: "cascade" }),
    orderId: text("order_id").notNull().unique(), // order ID untuk Midtrans
    snapToken: text("snap_token"), // token dari Midtrans Snap
    totalBayar: decimal("total_bayar", { precision: 10, scale: 2 }).notNull(),
    status: statusPembayaranEnum("status").default("menunggu").notNull(),
    paymentType: text("payment_type"), // gopay, bca, dll
    transactionId: text("transaction_id"), // dari Midtrans response
    paidAt: timestamp("paid_at"),
    expiredAt: timestamp("expired_at"),
    createdAt: timestamp("created_at").defaultNow().notNull(),
    updatedAt: timestamp("updated_at")
      .defaultNow()
      .$onUpdate(() => new Date())
      .notNull(),
  },
  (table) => [
    index("pembayaran_event_orderId_idx").on(table.orderId),
    index("pembayaran_event_pesertaEventId_idx").on(table.pesertaEventId),
    index("pembayaran_event_status_idx").on(table.status),
  ]
)

// ─── Relations ────────────────────────────────────────────────────────────────

export const kepalaRumahRelations = relations(kepalaRumah, ({ one, many }) => ({
  user: one(user, {
    fields: [kepalaRumah.userId],
    references: [user.id],
  }),
  anggotaKeluarga: many(anggotaKeluarga),
  pengajuanBansos: many(pengajuanBansos),
  pesertaEvent: many(pesertaEvent),
}))

export const anggotaKeluargaRelations = relations(
  anggotaKeluarga,
  ({ one }) => ({
    kepalaRumah: one(kepalaRumah, {
      fields: [anggotaKeluarga.kepalaRumahId],
      references: [kepalaRumah.id],
    }),
  })
)

export const programBansosRelations = relations(
  programBansos,
  ({ one, many }) => ({
    createdBy: one(user, {
      fields: [programBansos.createdBy],
      references: [user.id],
    }),
    pengajuan: many(pengajuanBansos),
  })
)

export const pengajuanBansosRelations = relations(
  pengajuanBansos,
  ({ one }) => ({
    program: one(programBansos, {
      fields: [pengajuanBansos.programId],
      references: [programBansos.id],
    }),
    kepalaRumah: one(kepalaRumah, {
      fields: [pengajuanBansos.kepalaRumahId],
      references: [kepalaRumah.id],
    }),
    diprosesByUser: one(user, {
      fields: [pengajuanBansos.diprosesByUserId],
      references: [user.id],
    }),
  })
)

export const pembangunanDesaRelations = relations(
  pembangunanDesa,
  ({ one, many }) => ({
    createdBy: one(user, {
      fields: [pembangunanDesa.createdBy],
      references: [user.id],
    }),
    foto: many(fotoPembangunan),
  })
)

export const fotoPembangunanRelations = relations(
  fotoPembangunan,
  ({ one }) => ({
    pembangunan: one(pembangunanDesa, {
      fields: [fotoPembangunan.pembangunanId],
      references: [pembangunanDesa.id],
    }),
    uploadedBy: one(user, {
      fields: [fotoPembangunan.uploadedBy],
      references: [user.id],
    }),
  })
)

export const eventDesaRelations = relations(eventDesa, ({ one, many }) => ({
  createdBy: one(user, {
    fields: [eventDesa.createdBy],
    references: [user.id],
  }),
  peserta: many(pesertaEvent),
}))

export const pesertaEventRelations = relations(pesertaEvent, ({ one }) => ({
  event: one(eventDesa, {
    fields: [pesertaEvent.eventId],
    references: [eventDesa.id],
  }),
  kepalaRumah: one(kepalaRumah, {
    fields: [pesertaEvent.kepalaRumahId],
    references: [kepalaRumah.id],
  }),
  pembayaran: one(pembayaranEvent, {
    fields: [pesertaEvent.id],
    references: [pembayaranEvent.pesertaEventId],
  }),
}))

export const pembayaranEventRelations = relations(
  pembayaranEvent,
  ({ one }) => ({
    pesertaEvent: one(pesertaEvent, {
      fields: [pembayaranEvent.pesertaEventId],
      references: [pesertaEvent.id],
    }),
  })
)
