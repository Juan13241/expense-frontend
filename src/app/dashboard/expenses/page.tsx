"use client";

import { useEffect, useState } from "react";
import ExpenseForm from "@/components/forms/ExpenseForm";
import ExpenseList from "@/components/expenses/ExpenseList";
import ExpenseTotal from "@/components/expenses/ExpenseTotal";
import { ExpenseService } from "@/services/expense/ExpenseService";
import ExpenseFilters from "@/components/expenses/ExpenseFilters";
import dynamic from "next/dynamic";

const ExpenseChart = dynamic(
  () => import("@/components/expenses/ExpenseChart"),
  { ssr: false }
);

interface Expense {
  _id: string;
  amount: number;
  category: string;
  description?: string;
  date: string;
}

export default function ExpensesPage() {

  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [editingExpense, setEditingExpense] = useState<Expense | null>(null);

  useEffect(() => {
    loadExpenses();
  }, []);

  const loadExpenses = async () => {
  try {
    const data = await ExpenseService.getAll();
    setExpenses(data || []);
  } catch (error) {
    console.error(error);
  }
};

  const handleFilter = async (filters: {
  category?: string;
  from?: string;
  to?: string;
}) => {
  try {
    const data = await ExpenseService.getAll(filters);
    setExpenses(data);
  } catch (error) {
    console.error(error);
  }
};

  const total = expenses.reduce((sum, exp) => {
  return sum + parseFloat(String(exp.amount));
  }, 0);

  console.log("EXPENSES:", expenses);
  console.log("TOTAL:", total);

  return (
  <div className="space-y-8">

    <h1 className="text-3xl font-bold">Registro de Gastos</h1>

    {/* FORMULARIO */}
    <ExpenseForm
      editingExpense={editingExpense}
      onExpenseCreated={async () => {
        setEditingExpense(null);
        await loadExpenses();
        window.dispatchEvent(new Event("expense-created"));
      }}
    />

    {/* FILTROS */}
    <ExpenseFilters onFilter={handleFilter} />

    {/* LISTA */}
    <ExpenseList
      expenses={expenses}
      onExpenseDeleted={loadExpenses}
      onEdit={(expense) => setEditingExpense(expense)}
    />

    {/* RESUMEN */}
    <ExpenseTotal total={total} />

    {/* GRAFICA */}
    <ExpenseChart expenses={expenses} />

  </div>
);
}