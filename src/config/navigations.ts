import {
  Building2,
  CalendarDays,
  HandHeart,
  LayoutDashboard,
  MapPin,
  Users,
  UsersRound,
} from "lucide-react"
import type { LucideIcon } from "lucide-react"

export interface NavItem {
  title: string
  url: string
  icon: LucideIcon
  badge?: number
}

export interface NavGroup {
  label: string
  items: Array<NavItem>
}

export const kdNavigation: Array<NavGroup> = [
  {
    label: "Umum",
    items: [
      {
        title: "Overview",
        url: "/dashboard/kd",
        icon: LayoutDashboard,
      },
    ],
  },
  {
    label: "Manajemen Warga",
    items: [
      {
        title: "Kepala Rumah",
        url: "/dashboard/kd/kepala-rumah",
        icon: Users,
      },
      {
        title: "Anggota Keluarga",
        url: "/dashboard/kd/anggota-keluarga",
        icon: UsersRound,
      },
    ],
  },
  {
    label: "Program Desa",
    items: [
      {
        title: "Bantuan Sosial",
        url: "/dashboard/kd/bansos",
        icon: HandHeart,
      },
      {
        title: "Pembangunan Desa",
        url: "/dashboard/kd/pembangunan",
        icon: Building2,
      },
      {
        title: "Event Desa",
        url: "/dashboard/kd/event",
        icon: CalendarDays,
      },
    ],
  },
  {
    label: "Pengaturan",
    items: [
      {
        title: "Profil Desa",
        url: "/dashboard/kd/profil-desa",
        icon: MapPin,
      },
    ],
  },
]

export const kkNavigation: Array<NavGroup> = [
  {
    label: "Umum",
    items: [
      {
        title: "Overview",
        url: "/dashboard/kk",
        icon: LayoutDashboard,
      },
    ],
  },
  {
    label: "Keluarga Saya",
    items: [
      {
        title: "Anggota Keluarga",
        url: "/dashboard/kk/anggota-keluarga",
        icon: UsersRound,
      },
    ],
  },
  {
    label: "Program Desa",
    items: [
      {
        title: "Bantuan Sosial",
        url: "/dashboard/kk/bansos",
        icon: HandHeart,
      },
      {
        title: "Event Desa",
        url: "/dashboard/kk/event",
        icon: CalendarDays,
      },
    ],
  },
]
