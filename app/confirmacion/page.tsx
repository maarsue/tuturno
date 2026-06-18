"use client";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";

function ConfirmacionContenido() {
  const params = useSearchParams();
  const nombre = params.get("nombre") || "Cliente";
  const fecha = params.get("fecha") || "-";
  const hora = params.get("hora") || "-";
  const personas = params.get("personas") || "-";

  return (
    <main className="min-h-screen bg-gray-50 flex items-center justify-center px-6">
      <div className="bg-white rounded-2xl shadow-md p-10 max-w-md w-full text-center">
        <div className="text-6xl mb-6">✅</div>
        <h1 className="text-2xl font-bold text-gray-800 mb-2">Reserva confirmada</h1>
        <p className="text-gray-500 mb-6">Te enviaremos la confirmacion por WhatsApp en unos minutos.</p>
        <div className="bg-gray-50 rounded-xl p-4 text-left text-sm text-gray-700 mb-6">
          <p className="mb-2"><span className="font-semibold">Nombre:</span> {nombre}</p>
          <p className="mb-2"><span className="font-semibold">Fecha:</span> {fecha}</p>
          <p className="mb-2"><span className="font-semibold">Hora:</span> {hora}</p>
          <p><span className="font-semibold">Personas:</span> {personas}</p>
        </div>
        <a href="/" className="bg-green-600 text-white font-bold px-6 py-3 rounded-full">
          Volver al inicio
        </a>
      </div>
    </main>
  );
}

export default function Confirmacion() {
  return (
    <Suspense>
      <ConfirmacionContenido />
    </Suspense>
  );
}