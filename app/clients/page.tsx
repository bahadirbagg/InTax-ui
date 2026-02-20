export default function ClientsPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold">Clients</h1>

      <div className="grid grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-2xl shadow">
          <h3 className="font-medium">Acme Corp</h3>
          <p className="text-sm text-gray-500 mt-2">Active since 2023</p>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow">
          <h3 className="font-medium">Nova Ltd</h3>
          <p className="text-sm text-gray-500 mt-2">Active since 2022</p>
        </div>
      </div>
    </div>
  )
}
