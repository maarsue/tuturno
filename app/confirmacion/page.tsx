export default function Confirmacion() {
  return (
    <main className="min-h-screen bg-gray-50 flex items-center justify-center px-6">
      <div className="bg-white rounded-2xl shadow-md p-10 max-w-md w-full text-center">
        <div className="text-6xl mb-6">✅</div>
        <h1 className="text-2xl font-bold text-gray-800 mb-2">Reserva confirmada</h1>
        <p className="text-gray-500 mb-6">Te enviaremos la confirmacion por WhatsApp en unos minutos.</p>
        <div className="bg-gray-50 rounded-xl p-4 text-left text-sm text-gray-700 mb-6">
          <p className="mb-2"><span className="font-semibold">Nombre:</span> Juan Perez</p>
          <p className="mb-2"><span className="font-semibold">Fecha:</span> 17/06/2026</p>
          <p className="mb-2"><span className="font-semibold">Hora:</span> 13:00</p>
          <p><span className="font-semibold">Personas:</span> 2</p>
        </div>
        <a href="/" className="bg-green-600 text-white font-bold px-6 py-3 rounded-full">
          Volver al inicio
        </a>
      </div>
    </main>
  )
}