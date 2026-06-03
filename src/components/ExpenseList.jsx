import ExpenseCard from "./ExpenseCard";

function ExpenseList({
  expenses,
  deleteExpense,
}) {
  return (
    <div className="mt-8 space-y-4">

      {expenses.length === 0 ? (
        <div className="text-center text-gray-500">
          Aucune dépense enregistrée
        </div>
      ) : (
        expenses.map((expense) => (
          <ExpenseCard
            key={expense.id}
            expense={expense}
            deleteExpense={deleteExpense}
          />
        ))
      )}

    </div>
  );
}

export default ExpenseList;