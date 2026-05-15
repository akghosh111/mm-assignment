import type { Expense } from "../types/expense";
import ExpenseCard from "./ExpenseCard";

type ExpenseListProps = {
  expenses: Expense[];
  onDelete: (id: string) => void;
};

const ExpenseList = ({
  expenses,
  onDelete,
}: ExpenseListProps) => {
  if (expenses.length === 0) {
    return (
      <div className="bg-white rounded-2xl p-12 border-2 border-dashed border-gray-100 flex flex-col items-center justify-center text-center">
        <div className="w-12 h-12 bg-gray-50 rounded-full flex items-center justify-center mb-4">
          <span className="text-2xl">📋</span>
        </div>
        <p className="text-gray-400 font-medium">No expenses yet. Start by adding one above!</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {expenses.map((expense) => (
        <ExpenseCard
          key={expense.id}
          expense={expense}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
};

export default ExpenseList;