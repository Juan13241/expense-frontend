"use client";

import { ExpenseService } from "@/services/expense/ExpenseService";

interface Expense {
  _id: string;
  amount: number;
  category: string;
  description?: string;
  date: string;
}

interface Props {
  expenses?: Expense[];
  onExpenseDeleted?: () => void;
  onEdit?: (expense: Expense) => void;
}

export default function ExpenseList({ expenses = [], onExpenseDeleted, onEdit }: Props) {

  const handleDelete = async (id: string) => {
  try {
    console.log("ID que se intenta eliminar:", id);

    await ExpenseService.delete(id);

    if (onExpenseDeleted) {
      await onExpenseDeleted?.();
    }

  } catch (error) {
    console.error("Error deleting expense:", error);
  }
};
  return (
    <div className="mt-6">
      <h2 className="text-xl font-semibold mb-4">Lista de Gastos</h2>

      {expenses.length === 0 ? (
        <p>No hay gastos registrados.</p>
      ) : (
        <ul className="space-y-3">
          {expenses.map((expense) => (
           <li
  key={expense._id}
  className="border p-3 rounded flex justify-between items-center bg-white shadow-sm"
>
  <div>
    <p className="font-semibold">{expense.category}</p>
    <p className="text-sm text-gray-500">{expense.description}</p>
    <p className="text-xs text-gray-400">
      {new Date(expense.date).toLocaleDateString()}
    </p>
  </div>

  <div className="flex items-center gap-2">

    <span className="font-bold text-lg">${expense.amount}</span>

    <button
      onClick={() => onEdit?.(expense)}
      className="bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600"
    >
      Editar
    </button>

    <button
      onClick={() => handleDelete(expense._id)}
      className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
    >
      Eliminar
    </button>

  </div>
</li>
          ))}
        </ul>
      )}
    </div>
  );
}