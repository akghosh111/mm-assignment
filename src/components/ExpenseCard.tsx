import type { Expense } from "../types/expense";

type ExpenseCardProps = {
  expense: Expense;
  onDelete: (id: string) => void;
};

const categoryColors: Record<string, string> = {
  Food: "#82c341",
  Travel: "#fdc934",
  Utilities: "#09ce91",
  Marketing: "#82c341",
  Other: "#09ce91",
};

const ExpenseCard = ({
  expense,
  onDelete,
}: ExpenseCardProps) => {
  const bgColor = categoryColors[expense.category] || "#09ce91";

  return (
    <div 
      className="rounded-2xl p-5 flex flex-col justify-between shadow-sm hover:shadow-md transition-shadow duration-200 min-h-40 w-full"
      style={{ backgroundColor: bgColor }}
    >
      <div className="flex justify-between items-start">
        <div className="flex flex-col gap-1">
          <span className="text-[10px] uppercase tracking-wider font-bold text-black/50">
            {expense.category}
          </span>
          <h3 className="text-xl font-bold text-black leading-tight">{expense.name}</h3>
        </div>
        <button 
          onClick={() => onDelete(expense.id)}
          className="text-black/40 hover:text-black transition-colors p-1"
          aria-label="Delete expense"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <line x1="18" y1="6" x2="6" y2="18"></line>
            <line x1="6" y1="6" x2="18" y2="18"></line>
          </svg>
        </button>
      </div>

      <div className="mt-auto flex justify-between items-end">
        <p className="text-2xl font-black text-black">
          ₹{expense.amount.toLocaleString()}
        </p>
        <span className="text-[10px] font-medium text-black/60">
          {new Date(expense.createdAt).toLocaleDateString()}
        </span>
      </div>
    </div>
  );
};

export default ExpenseCard;
