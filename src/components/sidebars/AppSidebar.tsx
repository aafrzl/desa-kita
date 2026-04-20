import { useRouterState } from "@tanstack/react-router"
import { SidebarNavMain } from "./SidebarNavMain"
import { SidebarUserMenu } from "./SidebarUserMenu"
import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarRail,
} from "@/components/ui/sidebar"
import { kdNavigation, kkNavigation } from "@/config/navigations"

interface AppSidebarProps {
  role: "kd" | "kk"
  user: {
    name: string
    email: string
    image?: string | null
    role: string
  }
}

export function AppSidebar({ role, user }: AppSidebarProps) {
  const pathname = useRouterState({ select: (s) => s.location.pathname })
  const navigation = role === "kd" ? kdNavigation : kkNavigation

  return (
    <Sidebar collapsible="icon" variant="sidebar">
      {/* Header */}
      <SidebarHeader className="border-b border-sidebar-border px-4 py-3 h-15">
        <div className="flex items-center gap-2">
          <div className="flex size-8 items-center justify-center rounded-lg bg-zinc-950 text-white text-sm font-bold shrink-0">
            D
          </div>
          <div className="grid flex-1 text-left text-sm leading-tight group-data-[collapsible=icon]:hidden">
            <span className="font-semibold text-zinc-900">DesaKita</span>
            <span className="text-xs text-zinc-500">
              {role === "kd" ? "Kepala Desa" : "Kepala Rumah"}
            </span>
          </div>
        </div>
      </SidebarHeader>

      {/* Navigation */}
      <SidebarContent className="px-2 py-2">
        <SidebarNavMain groups={navigation} pathname={pathname} />
      </SidebarContent>

      {/* User Menu Footer */}
      <SidebarUserMenu
        name={user.name}
        email={user.email}
        image={user.image}
        role={user.role}
      />

      <SidebarRail />
    </Sidebar>
  )
}