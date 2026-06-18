export default function Admin() {
  const reservas = [
    { id: 1, nombre: "Carlos Quispe", whatsapp: "987654321", fecha: "17/06/2026", hora: "12:00", personas: 2, estado: "confirmada" },
    { id: 2, nombre: "Maria Lopez", whatsapp: "912345678", fecha: "17/06/2026", hora: "13:30", personas: 4, estado: "pendiente" },
    { id: 3, nombre: "Luis Torres", whatsapp: "998877665", fecha: "17/06/2026", hora: "19:00", personas: 3, estado: "confirmada" },
    { id: 4, nombre: "Ana Flores", whatsapp: "976543210", fecha: "17/06/2026", hora: "20:30", personas: 2, estado: "pendiente" },
  ]

  return (
    <main className="min-h-screen bg-gray-50">
      <div className="bg-green-600 text-white py-6 px-8 flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold">Panel de Administración</h1>
          <p className="text-green-100 text-sm">TuTurno — El Arte del Café</p>
        </div>
        <span className="bg-white text-green-600 font-bold px-4 py-2 rounded-full text-sm">
          Hoy: 17/06/2026
        </span>
      </div>

      <div className="max-w-5xl mx-auto px-6 py-10">
        <div className="grid grid-cols-3 gap-6 mb-10">
          <div className="bg-white rounded-xl shadow-sm p-6 text-center">
            <p className="text-4xl font-bold text-green-600">4</p>
            <p className="text-gray-500 mt-1">Reservas hoy</p>
          </div>
          <div className="bg-white rounded-xl shadow-sm p-6 text-center">
            <p className="text-4xl font-bold text-green-600">2</p>
            <p className="text-gray-500 mt-1">Confirmadas</p>
          </div>
          <div className="bg-white rounded-xl shadow-sm p-6 text-center">
            <p className="text-4xl font-bold text-yellow-500">2</p>
            <p className="text-gray-500 mt-1">Pendientes</p>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-gray-100 text-gray-600 uppercase text-xs">
              <tr>
                <th className="px-6 py-4 text-left">Cliente</th>
                <th className="px-6 py-4 text-left">WhatsApp</th>
                <th className="px-6 py-4 text-left">Hora</th>
                <th className="px-6 py-4 text-left">Personas</th>
                <th className="px-6 py-4 text-left">Estado</th>
              </tr>
            </thead>
            <tbody>
              {reservas.map((r) => (
                <tr key={r.id} className="border-t border-gray-100">
                  <td className="px-6 py-4 font-medium text-gray-800">{r.nombre}</td>
                  <td className="px-6 py-4 text-gray-500">{r.whatsapp}</td>
                  <td className="px-6 py-4 text-gray-700">{r.hora}</td>
                  <td className="px-6 py-4 text-gray-700">{r.personas}</td>
                  <td className="px-6 py-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-bold ${r.estado === "confirmada" ? "bg-green-100 text-green-700" : "bg-yellow-100 text-yellow-700"}`}>
                      {r.estado}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </main>
  )
}