"use client";
import { useEffect, useState } from "react";

interface Reserva {
  id: number;
  nombre: string;
  whatsapp: string;
  fecha: string;
  hora: string;
  personas: string;
  estado: string;
}

export default function Admin() {
  const [reservas, setReservas] = useState<Reserva[]>([]);

  useEffect(() => {
    const guardadas = JSON.parse(localStorage.getItem("reservas") || "[]");
    const conEstado = guardadas.map((r: Reserva) => ({ ...r, estado: r.estado || "confirmada" }));
    setReservas(conEstado);
  }, []);

  const guardar = (nuevas: Reserva[]) => {
    setReservas(nuevas);
    localStorage.setItem("reservas", JSON.stringify(nuevas));
  };

  const confirmar = (id: number) => {
    guardar(reservas.map(r => r.id === id ? { ...r, estado: "confirmada" } : r));
  };

  const cancelar = (id: number) => {
    guardar(reservas.map(r => r.id === id ? { ...r, estado: "cancelada" } : r));
  };

  const eliminar = (id: number) => {
    guardar(reservas.filter(r => r.id !== id));
  };

  const limpiarTodo = () => {
    guardar([]);
  };

  const confirmadas = reservas.filter(r => r.estado === "confirmada").length;
  const pendientes = reservas.filter(r => r.estado === "pendiente").length;

  return (
    <main className="min-h-screen bg-gray-50">
      <div className="bg-green-600 text-white py-6 px-8 flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold">Panel de Administración</h1>
          <p className="text-green-100 text-sm">TuTurno — El Arte del Café</p>
        </div>
        <div className="flex items-center gap-4">
          <span className="bg-white text-green-600 font-bold px-4 py-2 rounded-full text-sm">
            {new Date().toLocaleDateString("es-PE")}
          </span>
          <button onClick={limpiarTodo} className="bg-red-500 text-white px-4 py-2 rounded-full text-sm font-bold">
            Limpiar todo
          </button>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-6 py-10">
        <div className="grid grid-cols-3 gap-6 mb-10">
          <div className="bg-white rounded-xl shadow-sm p-6 text-center">
            <p className="text-4xl font-bold text-green-600">{reservas.length}</p>
            <p className="text-gray-500 mt-1">Reservas totales</p>
          </div>
          <div className="bg-white rounded-xl shadow-sm p-6 text-center">
            <p className="text-4xl font-bold text-green-600">{confirmadas}</p>
            <p className="text-gray-500 mt-1">Confirmadas</p>
          </div>
          <div className="bg-white rounded-xl shadow-sm p-6 text-center">
            <p className="text-4xl font-bold text-yellow-500">{pendientes}</p>
            <p className="text-gray-500 mt-1">Pendientes</p>
          </div>
        </div>

        {reservas.length === 0 ? (
          <div className="bg-white rounded-2xl shadow-sm p-10 text-center text-gray-400">
            No hay reservas aun. Las reservas apareceran aqui cuando los clientes reserven.
          </div>
        ) : (
          <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
            <table className="w-full text-sm">
              <thead className="bg-gray-100 text-gray-600 uppercase text-xs">
                <tr>
                  <th className="px-6 py-4 text-left">Cliente</th>
                  <th className="px-6 py-4 text-left">WhatsApp</th>
                  <th className="px-6 py-4 text-left">Fecha</th>
                  <th className="px-6 py-4 text-left">Hora</th>
                  <th className="px-6 py-4 text-left">Personas</th>
                  <th className="px-6 py-4 text-left">Estado</th>
                  <th className="px-6 py-4 text-left">Acciones</th>
                </tr>
              </thead>
              <tbody>
                {reservas.map((r) => (
                  <tr key={r.id} className="border-t border-gray-100">
                    <td className="px-6 py-4 font-medium text-gray-800">{r.nombre}</td>
                    <td className="px-6 py-4 text-gray-500">{r.whatsapp}</td>
                    <td className="px-6 py-4 text-gray-700">{r.fecha}</td>
                    <td className="px-6 py-4 text-gray-700">{r.hora}</td>
                    <td className="px-6 py-4 text-gray-700">{r.personas}</td>
                    <td className="px-6 py-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                        r.estado === "confirmada" ? "bg-green-100 text-green-700" :
                        r.estado === "cancelada" ? "bg-red-100 text-red-700" :
                        "bg-yellow-100 text-yellow-700"
                      }`}>
                        {r.estado}
                      </span>
                    </td>
                    <td className="px-6 py-4 flex gap-2">
                      <button onClick={() => confirmar(r.id)} className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-bold">
                        Confirmar
                      </button>
                      <button onClick={() => cancelar(r.id)} className="bg-yellow-100 text-yellow-700 px-3 py-1 rounded-full text-xs font-bold">
                        Cancelar
                      </button>
                      <button onClick={() => eliminar(r.id)} className="bg-red-100 text-red-700 px-3 py-1 rounded-full text-xs font-bold">
                        Eliminar
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </main>
  );
}