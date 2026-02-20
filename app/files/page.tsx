export default function FilesPage() {
  return (
    <div className="bg-white/40 backdrop-blur-xl rounded-3xl p-8 shadow-xl">
      <h1 className="text-2xl font-semibold mb-6">Files Management</h1>

      <div className="space-y-4">
        <div className="bg-white/50 p-4 rounded-2xl">Invoices</div>
        <div className="bg-white/50 p-4 rounded-2xl">Reporting</div>
        <div className="bg-white/50 p-4 rounded-2xl">Analysis</div>
      </div>
    </div>
  )
}
