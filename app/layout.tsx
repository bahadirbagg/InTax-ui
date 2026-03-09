import "./globals.css"
import Sidebar from "@/components/Sidebar"

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="min-h-screen text-gray-800 font-sans" style={{ backgroundColor: "#d8d9e2" }}>
        <div className="flex h-screen p-4 sm:p-6 gap-6 relative overflow-hidden">

          <Sidebar />

          <div className="flex-1 flex flex-col gap-6">
            <div className="flex-1 overflow-auto">
              {children}
            </div>
          </div>

        </div>
      </body>
    </html>
  )
}
