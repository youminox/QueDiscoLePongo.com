import Link from "next/link";

export default function NotFound() {
  return (
    <div className="wrap py-24 text-center">
      <p className="font-mono text-sm font-bold text-[#0284c7]">Error 404</p>
      <h1 className="mt-2 font-display text-4xl font-extrabold text-slate-900">
        No encontramos esa guía de almacenamiento
      </h1>
      <p className="mx-auto mt-3 max-w-lg text-sm text-slate-600">
        Es posible que la ruta haya cambiado. Usa nuestro buscador de compatibilidad o navega por las categorías principales para encontrar el disco exacto para tu equipo.
      </p>
      <div className="mt-7 flex flex-wrap justify-center gap-3">
        <Link href="/buscador/" className="btn btn-cyan text-sm">
          Ir al Buscador de Compatibilidad
        </Link>
        <Link href="/" className="rounded-full border border-slate-300 bg-white px-5 py-2.5 font-display text-sm font-bold text-slate-900 hover:border-[#06b6d4]">
          Volver al inicio
        </Link>
      </div>
    </div>
  );
}
