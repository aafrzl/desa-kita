import { KbdGroup } from "../ui/kbd"
import { Tooltip, TooltipContent, TooltipTrigger } from "../ui/tooltip"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import { Separator } from "@/components/ui/separator"
import { SidebarTrigger } from "@/components/ui/sidebar"

interface BreadcrumbItem {
  label: string
  url?: string
}

interface DashboardTopbarProps {
  breadcrumbs?: Array<BreadcrumbItem>
}

const shortcut = [{
  mac: ['⌘', 'B'],
  windows: ['Ctrl', 'B'],
}]

export function DashboardTopbar({ breadcrumbs = [] }: DashboardTopbarProps) {
  // Check if user is using Mac or Windows
  const isMac = navigator.userAgent.indexOf('Mac') > -1;
  
  return (
    <header className="flex h-15 shrink-0 items-center gap-2 border-b border-border bg-card px-4">
      <Tooltip>
        <TooltipTrigger>
          <SidebarTrigger className="-ml-1 text-muted-foreground hover:text-foreground" />
        </TooltipTrigger>
        <TooltipContent>
          <span>Toggle Sidebar</span>
          <KbdGroup>
            <kbd>{isMac ? shortcut[0].mac[0] : shortcut[0].windows[0]}</kbd>
            <span>+</span>
            <kbd>{isMac ? shortcut[0].mac[1] : shortcut[0].windows[1]}</kbd>
          </KbdGroup>
        </TooltipContent>
      </Tooltip>
      <Separator orientation="vertical" className="mx-1 h-full" />
      <Breadcrumb>
        <BreadcrumbList>
          {breadcrumbs.map((crumb, index) => {
            const isLast = index === breadcrumbs.length - 1
            return (
              <div key={index} className="flex items-center gap-1.5">
                <BreadcrumbItem>
                  {isLast ? (
                    <BreadcrumbPage className="text-sm font-medium text-foreground">
                      {crumb.label}
                    </BreadcrumbPage>
                  ) : (
                    <BreadcrumbLink
                      href={crumb.url ?? "#"}
                      className="text-sm text-muted-foreground hover:text-foreground"
                    >
                      {crumb.label}
                    </BreadcrumbLink>
                  )}
                </BreadcrumbItem>
                {!isLast && <BreadcrumbSeparator />}
              </div>
            )
          })}
        </BreadcrumbList>
      </Breadcrumb>
    </header>
  )
}