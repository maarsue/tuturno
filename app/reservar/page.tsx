"use client";
import { useState } from "react";

export default function Reservar() {
  const [nombre, setNombre] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [fecha, setFecha] = useState("");
  const [hora, setHora] = useState("");
  const [personas, setPersonas] = useState("1 persona");

  const confirmar = () => {
    const reserva = { nombre, whatsapp, fecha, hora, personas, id: Date.now() };
    const existentes = JSON.parse(localStorage.getItem("reservas") || "[]");
    existentes.push(reserva);
    localStorage.setItem("reservas", JSON.stringify(existentes));
    
    const mensaje = `Hola! Quiero reservar una mesa.%0ANombre: ${nombre}%0AWhatsApp: ${whatsapp}%0AFecha: ${fecha}%0AHora: ${hora}%0APersonas: ${personas}`;
    window.open(`https://wa.me/51947343728?text=${mensaje}`, "_blank");
    
    const params = new URLSearchParams({ nombre, whatsapp, fecha, hora, personas });
    window.location.href = `/confirmacion?${params.toString()}`;
  };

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
            <input type="text" placeholder="Ej: Juan Perez" className="w-full border border-gray-300 rounded-lg p-3 text-gray-700" value={nombre} onChange={e => setNombre(e.target.value)} />
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">Numero de WhatsApp</label>
            <input type="tel" placeholder="Ej: 999888777" className="w-full border border-gray-300 rounded-lg p-3 text-gray-700" value={whatsapp} onChange={e => setWhatsapp(e.target.value)} />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">Fecha</label>
              <input type="date" className="w-full border border-gray-300 rounded-lg p-3 text-gray-700" value={fecha} onChange={e => setFecha(e.target.value)} />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">Hora</label>
<select className="w-full border border-gray-300 rounded-lg p-3 text-gray-700" value={hora} onChange={e => setHora(e.target.value)}>
  <option value="">Selecciona una hora</option>
  <option>8:00 AM</option>
  <option>8:30 AM</option>
  <option>9:00 AM</option>
  <option>9:30 AM</option>
  <option>10:00 AM</option>
  <option>10:30 AM</option>
  <option>11:00 AM</option>
  <option>11:30 AM</option>
  <option>12:00 PM</option>
  <option>12:30 PM</option>
  <option>1:00 PM</option>
  <option>1:30 PM</option>
  <option>2:00 PM</option>
  <option>2:30 PM</option>
  <option>3:00 PM</option>
  <option>3:30 PM</option>
  <option>4:00 PM</option>
  <option>4:30 PM</option>
  <option>5:00 PM</option>
  <option>5:30 PM</option>
  <option>6:00 PM</option>
  <option>6:30 PM</option>
  <option>7:00 PM</option>
  <option>7:30 PM</option>
  <option>8:00 PM</option>
  <option>8:30 PM</option>
  <option>9:00 PM</option>
  <option>9:30 PM</option>
  <option>10:00 PM</option>
</select>
            </div>
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">Numero de personas</label>
            <select className="w-full border border-gray-300 rounded-lg p-3 text-gray-700" value={personas} onChange={e => setPersonas(e.target.value)}>
              <option>1 persona</option>
              <option>2 personas</option>
              <option>3 personas</option>
              <option>4 personas</option>
              <option>5 o mas personas</option>
            </select>
          </div>
          <button className="bg-green-600 text-white font-bold py-3 rounded-xl text-lg mt-2" onClick={confirmar}>
            Confirmar reserva
          </button>
        </div>
      </div>
    </main>
  );
}