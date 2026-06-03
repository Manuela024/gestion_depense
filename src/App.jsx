import { useState, useEffect } from "react";
import ExpenseForm from "./components/ExpenseForm";
import ExpenseList from "./components/ExpenseList";

function App() {
  const [expenses, setExpenses] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    const savedExpenses =
      JSON.parse(localStorage.getItem("expenses")) || [];

    setExpenses(savedExpenses);
  }, []);

  useEffect(() => {
    localStorage.setItem(
      "expenses",
      JSON.stringify(expenses)
    );
  }, [expenses]);

  const addExpense = (expense) => {
    setExpenses([
      ...expenses,
      {
        id: Date.now(),
        ...expense,
      },
    ]);
  };

  const deleteExpense = (id) => {
    setExpenses(
      expenses.filter((expense) => expense.id !== id)
    );
  };

  const total = expenses.reduce(
    (sum, expense) => sum + Number(expense.amount),
    0
  );

  const filteredExpenses = expenses.filter((expense) =>
    expense.title
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-slate-950 text-white p-6">

      <div className="max-w-5xl mx-auto">

        <h1 className="text-5xl font-bold text-center mb-8">
          💰 Gestionnaire de Dépenses
        </h1>

        <ExpenseForm addExpense={addExpense} />

        <input
          type="text"
          placeholder="Rechercher une dépense..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="
            w-full
            mt-6
            p-4
            rounded-xl
            bg-slate-900
            border
            border-slate-700
            outline-none
          "
        />

        <div className="grid md:grid-cols-3 gap-4 mt-6">

          <div className="bg-slate-900 p-5 rounded-xl">
            <h3 className="text-gray-400">
              Total Dépenses
            </h3>

            <p className="text-3xl font-bold">
              {expenses.length}
            </p>
          </div>

          <div className="bg-slate-900 p-5 rounded-xl">
            <h3 className="text-gray-400">
              Montant Total
            </h3>

            <p className="text-3xl font-bold text-green-400">
              {total.toLocaleString()} FCFA
            </p>
          </div>

          <div className="bg-slate-900 p-5 rounded-xl">
            <h3 className="text-gray-400">
              Dépense Moyenne
            </h3>

            <p className="text-3xl font-bold text-purple-400">
              {expenses.length
                ? Math.round(total / expenses.length)
                : 0}
              FCFA
            </p>
          </div>

        </div>

        <ExpenseList
          expenses={filteredExpenses}
          deleteExpense={deleteExpense}
        />

      </div>

    </div>
  );
}

export default App;