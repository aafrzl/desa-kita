import { createFileRoute, redirect } from '@tanstack/react-router';
import { Building2, UsersRound } from 'lucide-react';
import { LoginForm } from '@/components/LoginForm';
import Logo from '@/components/Logo';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { getSession } from '@/lib/auth.functions';

export const Route = createFileRoute('/login')({
  beforeLoad: async () => {
    const session = await getSession();

    if (session) {
      throw redirect({
        to:
          session.user.role === "kd"
            ? "/dashboard/kd"
            : "/dashboard/kk",
      });
    }
  },
  component: RouteComponent,
})

function RouteComponent() {
  return (
    <div className="min-h-screen w-full flex bg-background text-foreground font-sans">
      {/* Visual / Branding Side */}
      <div className="hidden lg:flex w-1/2 relative bg-foreground overflow-hidden flex-col justify-between p-14 border-r border-zinc-200/10">
        {/* Subtle minimalist gradients */}
        <div className="absolute top-0 right-0 -mr-32 -mt-32 w-[600px] h-[600px] rounded-full bg-white opacity-[0.02] blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 -ml-32 -mb-32 w-[600px] h-[600px] rounded-full bg-zinc-500 opacity-[0.05] blur-3xl pointer-events-none" />

        <div className="relative z-10 flex items-center gap-3 mix-blend-difference">
          <Logo variant='light' />
        </div>

        <div className="relative z-10 space-y-6 max-w-lg mb-20 text-white">
          <h1 className="text-4xl lg:text-5xl font-medium tracking-tight leading-[1.1]">
            Sistem tata kelola desa yang terpadu.
          </h1>
          <p className="text-zinc-400 text-lg font-light leading-relaxed max-w-md">
            Platform komprehensif untuk mendigitalisasi administrasi, memonitor bantuan sosial, dan meningkatkan pelayanan warga.
          </p>
        </div>

        <div className="relative z-10 flex items-center gap-12 text-sm font-medium text-zinc-500">
          <div className="flex flex-col gap-1">
            <span className="text-white text-3xl font-medium tracking-tight">720+</span>
            <span className="uppercase tracking-widest text-xs">Warga Terdata</span>
          </div>
          <div className="h-10 w-px bg-white/10" />
          <div className="flex flex-col gap-1">
            <span className="text-white text-3xl font-medium tracking-tight">12</span>
            <span className="uppercase tracking-widest text-xs">Program Berjalan</span>
          </div>
        </div>
      </div>

      {/* Form Side */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-6 sm:p-12 relative overflow-hidden">
        <div className="w-full max-w-[380px] space-y-4 relative z-10">
          <div className="space-y-2 text-center">
            <div className="lg:hidden flex justify-center mb-4">
              <Logo variant='light' />
            </div>
            <h2 className="text-3xl font-medium tracking-tight">
              Selamat Datang
            </h2>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Masuk ke akun Anda untuk mengakses pusat kendali. Pilih untuk masuk sesuai dengan pilihan yang ada dibawah ini.
            </p>
          </div>

          <div className="space-y-2 text-center">
            <Tabs
              defaultValue="kd"
              className="w-full"
              orientation='horizontal'
            >
              <TabsList className="w-full bg-zinc-100 border border-zinc-200 rounded-xl">
                <TabsTrigger
                  value="kd"
                >
                  <Building2 />
                  Kepala Desa
                </TabsTrigger>
                <TabsTrigger
                  value="kk"
                >
                  <UsersRound />
                  Kepala Rumah
                </TabsTrigger>
              </TabsList>

              <TabsContent value="kd" className="mt-5">
                <LoginForm role="kd" />
              </TabsContent>

              <TabsContent value="kk" className="mt-5">
                <LoginForm role="kk" />
              </TabsContent>
            </Tabs>
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <span className="w-full border-t border-zinc-200" />
              </div>
              <div className="relative flex justify-center text-[11px] uppercase">
                <span className="bg-[#fafafa] px-4 text-zinc-400 font-medium tracking-widest">
                  Aman & Terenkripsi
                </span>
              </div>
            </div>
          </div>

          <div className="pt-8 text-center">
            <p className="text-xs text-zinc-400 leading-relaxed font-light">
              Dengan mengakses sistem ini, Anda menyetujui Ketentuan Layanan dan Kebijakan Privasi DesaKita.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
