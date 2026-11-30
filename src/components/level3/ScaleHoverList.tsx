import { HOVER_TECNOLOGIES } from "../../data/mockLists";

// Renderiza una lista a partir de datos externos al componente.
// Aqui no hace falta un hook: el hover se aplicara con pseudoclases css y no necesitariamos guardar estado.

export const ScaleHoverList = () => {
  return (
    <div className="rounded-xl border border-slate-700 bg-slate-800/60 p-5">
      <h3 className="mb-3 font-semibold text-emerald-400">
        Lista con escala y color al hover
      </h3>
      <ul className="space-y-3">
        {/* map transforma cada objeto de datos en elementos de la lista */}
        {HOVER_TECNOLOGIES.map((tech) => (
          <li
            key={tech.id}
            className="flex cursor-pointer items-center justify-between rounded-lg bg-slate-900 px-4 py-3 text-slate-200 transition-all duration-300 hover:scale-105 hover:bg-violet-600 hover:text-white"
          >
            {/* Cada propiedad del objeto ocupa su lugar dentro de la fila */}
            <span className="font-semibold">{tech.name}</span>
            <span className="text-sm opacity-80">{tech.category}</span>
          </li>
        ))}
      </ul>
    </div>
  );
};
