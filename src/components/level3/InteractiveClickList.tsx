import { useState } from "react";
import { INITIAL_ITEMS_CLICKS } from "../../data/mockLists";
import type { InteractiveItem } from "../../types/interactive.types";

// Demostrar una actualizacion inmutable de una coleccion en estado.
// Al hacer clic en una fila, solo se invierte el campo activo del elemento cuyo id coincide
// las demas filas converva sus valores

export const InteractiveClickList = () => {
  const [items, setItems] = useState<InteractiveItem[]>(INITIAL_ITEMS_CLICKS);
  const handleToggleItem = (id: number) => {
    setItems((prevItems) =>
      prevItems.map((item) =>
        item.id === id ? { ...item, active: !item.active } : item,
      ),
    );
  };
  return (
    <div className="rounded-xl border border-slate-700 bg-slate-800/60 p-5">
      <h3 className="mb-3 font-semibold text-emerald-400">
        Lista interactiva al hacer clic
      </h3>
      <ul className="space-y-2">
        {items.map((item) => (
          <li
            key={item.id}
            onClick={() => handleToggleItem(item.id)}
            className={`cursor-pointer select-none rounded-lg px-4 py-3 font-medium transition-all duration-300 ${
              item.active
                ? "bg-emerald-600 text-white"
                : "bg-slate-900 text-slate-300 hover:bg-slate-700"
            }`}
          >
            {item.active ? item.activeText : item.initialText}
          </li>
        ))}
      </ul>
    </div>
  );
};
