import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "El Arte del Café",
  description: "Sistema de reservas",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body>
        <nav className="bg-white border-b border-gray-200 px-8 py-3 flex justify-between items-center">
          <a href="/" className="flex items-center gap-3">
            <img src="/logo.jpg" alt="El Arte del Café" className="h-16 w-16 rounded-full object-cover" />
            <span className="text-green-700 font-bold text-lg">El Arte del Café</span>
          </a>
          <div className="flex gap-6 text-sm font-medium">
            <a href="/" className="text-gray-600 hover:text-green-600">Inicio</a>
            <a href="/reservar" className="text-gray-600 hover:text-green-600">Reservar</a>
            <a href="/admin" className="bg-green-600 text-white px-4 py-2 rounded-full">Panel Admin</a>
          </div>
        </nav>
        {children}
      </body>
    </html>
  );
}