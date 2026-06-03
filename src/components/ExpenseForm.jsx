import { useState } from "react";

function ExpenseForm({ addExpense }) {
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!title || !amount || !category) return;

    addExpense({
      title,
      amount,
      category,
      date: new Date().toLocaleDateString("fr-FR"),
    });

    setTitle("");
    setAmount("");
    setCategory("");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-slate-900 p-6 rounded-xl"
    >
      <div className="grid md:grid-cols-3 gap-4">

        <input
          type="text"
          placeholder="Nom de la dépense"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="bg-slate-800 p-3 rounded-lg outline-none"
        />

        <input
          type="number"
          placeholder="Montant"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          className="bg-slate-800 p-3 rounded-lg outline-none"
        />

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="bg-slate-800 p-3 rounded-lg outline-none"
        >
          <option value="">
            Choisir une catégorie
          </option>

          <option>Nourriture</option>
          <option>Transport</option>
          <option>Internet</option>
          <option>Loisirs</option>
          <option>Autres</option>
        </select>

      </div>

      <button
        className="
          mt-5
          bg-purple-600
          hover:bg-purple-700
          px-6
          py-3
          rounded-lg
        "
      >
        Ajouter une dépense
      </button>

    </form>
  );
}

export default ExpenseForm;