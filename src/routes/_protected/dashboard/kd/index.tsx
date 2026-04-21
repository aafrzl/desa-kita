import { createFileRoute, redirect } from "@tanstack/react-router"
import { Building2, CalendarDays, Clock, HandHeart, UsersRound } from "lucide-react"
import { StatCard } from "@/components/StatCard"
import { DashboardTopbar } from "@/components/sidebars/DashboardTopbar"

export const Route = createFileRoute("/_protected/dashboard/kd/")({
  beforeLoad: ({ context }) => {
    // Double check role — kalau bukan KD, redirect ke KK
    if (context.user.role !== "kd") {
      throw redirect({ to: "/dashboard/kk" })
    }
  },
  component: RouteComponent,
})

function RouteComponent() {
  const { user } = Route.useRouteContext()

  return (
    <div className="flex flex-col min-h-screen bg-zinc-50">
      <DashboardTopbar
        breadcrumbs={[
          { label: "Dashboard" },
          { label: "Overview" },
        ]}
      />
      <main className="flex-1 p-6 space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-foreground">
            Selamat Datang, {user.name} 👋
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            Berikut ringkasan kondisi desa hari ini.
          </p>
        </div>

        {/* Stat Cards */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <StatCard
            title="Total Kepala Rumah"
            value={100}
            description="KK terdaftar di desa"
            icon={UsersRound}
          />
          <StatCard
            title="Total Anggota Keluarga"
            value={250}
            description="Warga terdata keseluruhan"
            icon={UsersRound}
          />
          <StatCard
            title="Program Bansos Aktif"
            value={10}
            description="Program sedang berjalan"
            icon={HandHeart}
          />
          <StatCard
            title="Proyek Pembangunan"
            value={5}
            description="Proyek sedang berjalan"
            icon={Building2}
          />
          <StatCard
            title="Event Aktif"
            value={3}
            description="Event yang dipublikasikan"
            icon={CalendarDays}
          />
          <StatCard
            title="Pengajuan Menunggu"
            value={15}
            description="Bansos perlu diproses"
            icon={Clock}
          />
        </div>

      </main>
    </div>
  )
}