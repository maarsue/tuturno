import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "TuTurno",
  description: "Sistema de reservas para negocios locales",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body>
        <nav className="bg-white border-b border-gray-200 px-8 py-4 flex justify-between items-center">
          <a href="/" className="text-green-600 font-bold text-xl">TuTurno</a>
          <div className="flex gap-6 text-sm font-medium">
            <a href="/" className="text-gray-600 hover:text-green-600">Inicio</a>
            <a href="/reservar" className="text-gray-600 hover:text-green-600">Reservar</a>
            <a href="/admin" className="bg-green-600 text-white px-4 py-2 rounded-full hover:bg-green-700">Panel Admin</a>
          </div>
        </nav>
        {children}
      </body>
    </html>
  );
}