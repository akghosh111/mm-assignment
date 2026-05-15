import type { Expense } from "../types/expense";
import CurrencyConverter from "./CurrencyConverter";

type SummaryPanelProps = {
  expenses: Expense[];
};

const categoryColors: Record<string, string> = {
  Food: "#82c341",
  Travel: "#fdc934",
  Utilities: "#09ce91",
  Marketing: "#82c341",
  Other: "#09ce91",
};

const SummaryPanel = ({ expenses }: SummaryPanelProps) => {
  const grandTotal = expenses.reduce((sum, expense) => sum + expense.amount, 0);
  const categoryTotals = expenses.reduce(
    (acc, expense) => {
      const category = expense.category;
      acc[category] = (acc[category] || 0) + expense.amount;
      return acc;
    },
    {} as Record<string, number>,
  );

  return (
    <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm flex flex-col gap-6">
      <div className="flex flex-col gap-1">
        <span className="text-[10px] uppercase tracking-widest font-black text-gray-400">Total Spent</span>
        <p className="text-4xl font-black text-black">₹{grandTotal.toLocaleString()}</p>
      </div>

      <div className="flex flex-col gap-3">
        {Object.entries(categoryTotals).map(([category, total]) => (
          <div key={category} className="flex flex-col gap-1.5">
            <div className="flex justify-between items-center text-sm">
              <span className="font-bold text-gray-600">{category}</span>
              <span className="font-black text-black">₹{total.toLocaleString()}</span>
            </div>
            <div className="h-2 w-full bg-gray-50 rounded-full overflow-hidden">
              <div 
                className="h-full rounded-full transition-all duration-500"
                style={{ 
                  backgroundColor: categoryColors[category] || "#09ce91",
                  width: `${(total / grandTotal) * 100}%` 
                }}
              />
            </div>
          </div>
        ))}
        {expenses.length === 0 && (
          <p className="text-sm text-gray-400 italic">Add expenses to see breakdown</p>
        )}
      </div>

      <div className="pt-6 border-t border-gray-50">
        <CurrencyConverter total={grandTotal} />
      </div>
    </div>
  );
};

export default SummaryPanel;
