import "./globals.css"
import Sidebar from "@/components/Sidebar"
import Topbar from "@/components/Topbar"

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-gradient-to-b from-[#f6f7f9] to-[#eef1f4]">
        <div className="flex h-screen p-6 gap-6">

          <Sidebar />

          <div className="flex-1 flex flex-col gap-6">
            <Topbar />
            <div className="flex-1 overflow-auto">
              {children}
            </div>
          </div>

        </div>
      </body>
    </html>
  )
}
