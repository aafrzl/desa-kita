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
      <SidebarHeader className="border-b border-sidebar-border px-4 py-3 h-15">
        <div className="flex items-center gap-2">
          <div className="flex size-8 items-center justify-center rounded-lg bg-sidebar-primary text-sidebar-primary-foreground text-sm font-bold shrink-0">
            D
          </div>
          <div className="grid flex-1 text-left text-sm leading-tight group-data-[collapsible=icon]:hidden">
            <span className="font-semibold text-sidebar-foreground">
              DesaKita
            </span>
            <span className="text-xs text-muted-foreground">
              {role === "kd" ? "Kepala Desa" : "Kepala Rumah"}
            </span>
          </div>
        </div>
      </SidebarHeader>

      <SidebarContent className="px-2 py-2">
        <SidebarNavMain groups={navigation} pathname={pathname} />
      </SidebarContent>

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