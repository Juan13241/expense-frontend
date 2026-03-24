"use client";

import { useState, useEffect } from "react";

const categories = [
  "",
  "Comida",
  "Transporte",
  "Entretenimiento",
  "Servicios",
  "Salud",
  "Educación",
  "Compras",
  "Otros"
];

interface Props {
  onFilter: (filters: { category?: string; from?: string; to?: string }) => void;
}

export default function ExpenseFilters({ onFilter }: Props) {

  const [category, setCategory] = useState("");
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");

  const [initialized, setInitialized] = useState(false);

useEffect(() => {

  if (!initialized) {
    setInitialized(true);
    return;
  }

  const filters: {
    category?: string;
    from?: string;
    to?: string;
  } = {};

  if (category !== "") {
    filters.category = category;
  }

  if (from !== "") {
    filters.from = from;
  }

  if (to !== "") {
    filters.to = to;
  }

  onFilter(filters);

}, [category, from, to]);

  const handleClear = () => {
    setCategory("");
    setFrom("");
    setTo("");

    onFilter({});
  };

  return (
    <div className="flex flex-wrap gap-4 items-end mb-4">

      <div>
        <label className="text-sm">Categoría</label>
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="border px-2 py-1 rounded"
        >
          {categories.map((cat) => (
            <option key={cat} value={cat}>
              {cat || "Todas"}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className="text-sm">Desde</label>
        <input
          type="date"
          value={from}
          onChange={(e) => setFrom(e.target.value)}
          className="border px-2 py-1 rounded"
        />
      </div>

      <div>
        <label className="text-sm">Hasta</label>
        <input
          type="date"
          value={to}
          onChange={(e) => setTo(e.target.value)}
          className="border px-2 py-1 rounded"
        />
      </div>

      <button
        type="button"
        onClick={handleClear}
        className="bg-gray-300 px-4 py-1 rounded"
      >
        Limpiar
      </button>

    </div>
  );
}