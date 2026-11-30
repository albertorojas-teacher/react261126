import { useState } from "react";
import { ZOOM_STEPS } from "../../data/mockLists";

export const ZoomButtonList = () => {
  const [zoom, setZoom] = useState<boolean>(false);
  const handleZoom = () => setZoom((prev) => !prev);
  return (
    <div className="rounded-xl border border-slate-700 bg-slate-800/60 p-5">
      <div className="mb-4 flex items-center justify-between gap-2">
        <h3 className="font-semibold text-emerald-400">
          Lista con Zoom por Boton
        </h3>
        {/* Cada clic invierte la escala actual */}
        <button
          onClick={handleZoom}
          className="rounded-lg bg-emerald-500 px-3 text-xs font-bold text-slate-950 transition hover:bg-emerald-400"
        >
          {zoom ? "Reducir Tamaño" : "Aumentar Tamaño"}
        </button>
      </div>
      {/* La lista original permanecera igual, solo cambiara sus clases de presentacion */}
      <ul
        className={`origin-top-left space-y-2 transition-all duration-300 ${zoom ? "scale-105 text-lg" : "scale-100 text-sm"}`}
      >
        {/* Cada paso es texto simple, el indice indicara la fila en esta coleccion fija, que no se reordena ni modifica durante la sesion */}
        {ZOOM_STEPS.map((step, index) => (
          <li
            key={index}
            className="rounded-lg bg-slate-900 px-4 py-2.5 text-slate-200"
          >
            {step}
          </li>
        ))}
      </ul>
    </div>
  );
};
