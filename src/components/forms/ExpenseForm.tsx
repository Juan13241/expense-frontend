"use client";

import { useState, useEffect } from "react";
import { ExpenseService } from "@/services/expense/ExpenseService";

const categories = [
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
  onExpenseCreated: () => void;
  editingExpense?: any;
}

export default function ExpenseForm({ onExpenseCreated, editingExpense  }: Props) {

  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("");
  const [description, setDescription] = useState("");
  const [date, setDate] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
  if (editingExpense) {
    setAmount(String(editingExpense.amount));
    setCategory(editingExpense.category);
    setDescription(editingExpense.description || "");
    setDate(editingExpense.date?.split("T")[0]);
  }
}, [editingExpense]);
  const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();

  try {
    setLoading(true);
    setError("");

    if (editingExpense) {

  await ExpenseService.update(editingExpense._id, {
    amount: Number(amount),
    category,
    description,
    date
  });

} else {

  await ExpenseService.create({
    amount: Number(amount),
    category,
    description,
    date
  });

}

    setAmount("");
    setCategory("");
    setDescription("");
    setDate("");

    await onExpenseCreated?.();

  } catch (err: any) {
    console.error(err);
    setError(err?.message || "Error creating expense");
  } finally {
    setLoading(false);
  }
};

  return (
    <form
      onSubmit={handleSubmit}
      className="max-w-md space-y-4 bg-white p-6 rounded shadow"
    >
      <h2 className="text-xl font-bold">
      {editingExpense ? "Editar gasto" : "Registrar gasto"}
      </h2>

      {error && (
        <div className="text-red-500 text-sm">{error}</div>
      )}

      <div>
        <label className="block text-sm font-medium">Monto</label>
        <input
          type="number"
          step="0.01"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          required
          className="w-full border rounded px-3 py-2"
        />
      </div>

      <div>
        <label className="block text-sm font-medium">Categoría</label>
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          required
          className="w-full border rounded px-3 py-2"
        >
          <option value="">Seleccionar categoría</option>

          {categories.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium">Descripción</label>
        <input
          type="text"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="w-full border rounded px-3 py-2"
        />
      </div>

      <div>
        <label className="block text-sm font-medium">Fecha</label>
        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          required
          className="w-full border rounded px-3 py-2"
        />
      </div>

      <button
        type="submit"
        disabled={loading}
        className="w-full bg-black text-white py-2 rounded hover:bg-gray-800 disabled:opacity-50"
      >
        {loading
        ? "Guardando..."
        : editingExpense
        ? "Actualizar gasto"
        : "Guardar gasto"}
      </button>
    </form>
  );
}