export default function Reservar() {
  return (
    <main className="min-h-screen bg-gray-50">
      <div className="bg-green-600 text-white py-8 px-6 text-center">
        <h1 className="text-3xl font-bold">Hacer una reserva</h1>
        <p className="text-green-100 mt-2">Completa el formulario y te confirmamos por WhatsApp</p>
      </div>

      <div className="max-w-lg mx-auto mt-10 bg-white rounded-2xl shadow-md p-8">
        <div className="flex flex-col gap-5">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">Nombre completo</label>
            <input type="text" placeholder="Ej: Juan Perez" className="w-full border border-gray-300 rounded-lg p-3 text-gray-700" />
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">Numero de WhatsApp</label>
            <input type="tel" placeholder="Ej: 999888777" className="w-full border border-gray-300 rounded-lg p-3 text-gray-700" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">Fecha</label>
              <input type="date" className="w-full border border-gray-300 rounded-lg p-3 text-gray-700" />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">Hora</label>
              <input type="time" className="w-full border border-gray-300 rounded-lg p-3 text-gray-700" />
            </div>
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">Numero de personas</label>
            <select className="w-full border border-gray-300 rounded-lg p-3 text-gray-700">
              <option>1 persona</option>
              <option>2 personas</option>
              <option>3 personas</option>
              <option>4 personas</option>
              <option>5 o mas personas</option>
            </select>
          </div>
          <button className="bg-green-600 text-white font-bold py-3 rounded-xl text-lg mt-2">
            Confirmar reserva
          </button>
        </div>
      </div>
    </main>
  )
}