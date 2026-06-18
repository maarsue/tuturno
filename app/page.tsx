export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <section className="bg-green-600 text-white py-20 px-6 text-center">
        <h1 className="text-5xl font-bold mb-4">TuTurno</h1>
        <p className="text-xl mb-8">Sistema de reservas para negocios locales</p>
        <a href="/reservar" className="bg-white text-green-600 font-bold px-8 py-3 rounded-full text-lg">
          Hacer una reserva
        </a>
      </section>
      <section className="py-16 px-6 max-w-4xl mx-auto text-center">
        <h2 className="text-3xl font-bold text-gray-800 mb-12">Por que TuTurno?</h2>
        <div className="grid grid-cols-3 gap-8">
          <div className="p-6 rounded-xl border shadow-sm">
            <div className="text-4xl mb-4">📅</div>
            <h3 className="font-bold text-lg mb-2">Reservas online</h3>
            <p className="text-gray-500 text-sm">Tus clientes reservan desde su celular.</p>
          </div>
          <div className="p-6 rounded-xl border shadow-sm">
            <div className="text-4xl mb-4">💬</div>
            <h3 className="font-bold text-lg mb-2">Notificaciones WhatsApp</h3>
            <p className="text-gray-500 text-sm">Confirmaciones automaticas al instante.</p>
          </div>
          <div className="p-6 rounded-xl border shadow-sm">
            <div className="text-4xl mb-4">🪑</div>
            <h3 className="font-bold text-lg mb-2">Control de mesas</h3>
            <p className="text-gray-500 text-sm">Bloqueo automatico para evitar doble reserva.</p>
          </div>
        </div>
      </section>
    </main>
  )
}