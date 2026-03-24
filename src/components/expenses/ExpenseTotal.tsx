export default function ExpenseTotal({ total }: { total: number }) {

  return (
    <div className="grid grid-cols-3 gap-4">

      <div className="bg-white p-6 rounded shadow">
        <p className="text-sm text-gray-500">
          Total Gastado
        </p>
        <p className="text-2xl font-bold">
          ${total.toFixed(2)}
        </p>
      </div>

      <div className="bg-white p-6 rounded shadow">
        <p className="text-sm text-gray-500">
          Número de gastos
        </p>
        <p className="text-2xl font-bold">
          —
        </p>
      </div>

      <div className="bg-white p-6 rounded shadow">
        <p className="text-sm text-gray-500">
          Categoría principal
        </p>
        <p className="text-2xl font-bold">
          —
        </p>
      </div>

    </div>
  );
}