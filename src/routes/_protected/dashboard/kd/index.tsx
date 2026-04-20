import { createFileRoute, redirect } from "@tanstack/react-router"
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
      <main className="flex-1 p-6">
        <h1 className="text-2xl font-semibold text-zinc-900">
          Selamat Datang, {user.name} 👋
        </h1>
        <p className="text-zinc-500 text-sm mt-1">
          Panel Kepala Desa — DesaKita
        </p>
      </main>
    </div>
  )
}