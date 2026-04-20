export default function Logo({ variant }: { variant: "light" | "dark" }) {
  return (
    <div className="flex items-center justify-center gap-2">
      <div className="w-8 h-8 bg-green-700 rounded-lg flex items-center justify-center">
        <span className="text-white font-bold text-sm">D</span>
      </div>
      <h1 className={`text-2xl font-bold ${variant === "light" ? "text-background" : "text-foreground"}`}>DesaKita<span className="text-primary">.</span></h1>
    </div>
  )
}
