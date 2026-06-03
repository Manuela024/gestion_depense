import { motion } from "framer-motion";

import {
  FaTrash,
  FaUtensils,
  FaBus,
  FaWifi,
  FaGamepad,
  FaMoneyBill,
} from "react-icons/fa";

function ExpenseCard({
  expense,
  deleteExpense,
}) {
  const icons = {
    Nourriture: <FaUtensils />,
    Transport: <FaBus />,
    Internet: <FaWifi />,
    Loisirs: <FaGamepad />,
    Autres: <FaMoneyBill />,
  };

  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 20,
      }}
      animate={{
        opacity: 1,
        y: 0,
      }}
      className="
        bg-slate-900
        p-5
        rounded-xl
        flex
        justify-between
        items-center
      "
    >
      <div className="flex items-center gap-4">

        <div className="text-2xl text-purple-400">
          {icons[expense.category]}
        </div>

        <div>

          <h3 className="font-bold text-lg">
            {expense.title}
          </h3>

          <p className="text-gray-400">
            {expense.category}
          </p>

          <p className="text-sm text-gray-500">
            {expense.date}
          </p>

        </div>

      </div>

      <div className="flex items-center gap-4">

        <span className="font-bold text-green-400">
          {Number(
            expense.amount
          ).toLocaleString()}{" "}
          FCFA
        </span>

        <button
          onClick={() =>
            deleteExpense(expense.id)
          }
          className="
            text-red-500
            hover:scale-110
            transition
          "
        >
          <FaTrash />
        </button>

      </div>
    </motion.div>
  );
}

export default ExpenseCard;