import Navbar from "@/components/layout/Navbar"

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="grain min-h-screen relative" style={{ backgroundColor: "oklch(0.06 0.008 264)" }}>
      {/* Diagonal stripe — same as login */}
      <div className="stripe-bg absolute inset-0 pointer-events-none" />

      {/* Subtle ambient corner hint — very faint, doesn't distract */}
      <div
        className="absolute top-0 left-0 w-[300px] h-[200px] pointer-events-none"
        style={{
          background: "radial-gradient(ellipse at 0% 0%, rgba(230,57,70,0.04) 0%, transparent 100%)",
        }}
      />

      <div className="relative z-10">
        <Navbar />
        <main className="max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
          {children}
        </main>
      </div>
    </div>
  )
}
