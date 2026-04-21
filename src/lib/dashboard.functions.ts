import { createServerFn } from "@tanstack/react-start";
import { count, eq } from "drizzle-orm";
import { getSession } from "./auth.functions";
import { anggotaKeluarga, eventDesa, kepalaRumah, pembangunanDesa, pengajuanBansos, programBansos } from "./schema";
import { db } from "@/server/db";

export const getDashboardStats = createServerFn({method: "GET"}).handler(async () => {
  const session = await getSession();
  if(!session) throw new Error("Unauthorized");
  if(session.user.role !== "kd") throw new Error("Akun Anda tidak memiliki akses untuk mengakses dashboard ini");

  const [
    totalKepalaRumah,
    totalAnggota,
    totalBansosAktif,
    totalEventAktif,
    totalPembangunanBerjalan,
    totalPengajuanMenunggu,
  ] = await Promise.all([
    db
      .select({ count: count() })
      .from(kepalaRumah)
      .then((res: Array<{ count: number }>) => res[0]?.count || 0),
    db
      .select({ count: count() })
      .from(anggotaKeluarga)
      .then((res: Array<{ count: number }>) => res[0]?.count || 0),
    db
      .select({ count: count() })
      .from(programBansos)
      .where(eq(programBansos.isAktif, true))
      .then((res: Array<{ count: number }>) => res[0]?.count || 0),
    db
      .select({ count: count() })
      .from(eventDesa)
      .where(eq(eventDesa.isPublished, true))
      .then((res: Array<{ count: number }>) => res[0]?.count || 0),
    db
      .select({ count: count() })
      .from(pembangunanDesa)
      .where(eq(pembangunanDesa.status, "berjalan"))
      .then((res: Array<{ count: number }>) => res[0]?.count || 0),
    db
      .select({ count: count() })
      .from(pengajuanBansos)
      .where(eq(pengajuanBansos.status, "menunggu"))
      .then((res: Array<{ count: number }>) => res[0]?.count || 0),
  ]);

  return {
    totalKepalaRumah: Number(totalKepalaRumah),
    totalAnggota: Number(totalAnggota),
    totalBansosAktif: Number(totalBansosAktif),
    totalEventAktif: Number(totalEventAktif),
    totalPembangunanBerjalan: Number(totalPembangunanBerjalan),
    totalPengajuanMenunggu: Number(totalPengajuanMenunggu),
  };
});

// TODO: getRecentPengajuanBansos
// TODO: getRecentPembangunanDesa