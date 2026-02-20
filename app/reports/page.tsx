export default function ReportsPage() {
  return (
    <div className="bg-white/40 backdrop-blur-xl rounded-3xl p-8 shadow-xl">
      <h1 className="text-2xl font-semibold mb-6">Reports</h1>

      <div className="grid grid-cols-2 gap-6">
        <div className="bg-white/50 p-6 rounded-2xl">
          Monthly Revenue
        </div>
        <div className="bg-white/50 p-6 rounded-2xl">
          Performance Overview
        </div>
      </div>
    </div>
  )
}
