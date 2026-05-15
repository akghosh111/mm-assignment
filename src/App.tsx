import { useEffect, useState } from "react"
import type { Expense } from "./types/expense";
import ExpenseForm from "./components/ExpenseForm";
import ExpenseList from "./components/ExpenseList";
import SummaryPanel from "./components/SummaryPanel";

function App() {
  const [expenses, setExpenses] = useState<Expense[]>(() => {
    const storedExpenses = localStorage.getItem("expenses");
    return storedExpenses ? JSON.parse(storedExpenses) : [];
  });

  useEffect(() => {
    localStorage.setItem(
      "expenses",
      JSON.stringify(expenses)
    );
  }, [expenses]);

  const addExpense = (expense: Expense) => {
    setExpenses((prev) => [...prev, expense]);
  };

  const deleteExpense = (id: string) => {
    setExpenses((prev) =>
      prev.filter((expense) => expense.id !== id)
    );
  };

  return (
    <div className="min-h-screen bg-[#fafafa] font-sans text-black selection:bg-[#fdc934]">
      <div className="max-w-6xl mx-auto px-4 py-12 flex flex-col gap-12">
        <header className="flex flex-col gap-2 items-center md:items-start">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-[#82c341] rounded-lg rotate-12 flex items-center justify-center font-black">₹</div>
            <h1 className="text-4xl font-black tracking-tight uppercase italic">Expenseflow</h1>
          </div>
          <p className="text-gray-400 font-medium max-w-sm text-center md:text-left leading-relaxed">
            Manage your budget with clarity and style. Track all your expenses in a single, beautiful place.
          </p>
        </header>

        <main className="flex flex-col gap-12">
          <section className="flex flex-col gap-6">
            <h2 className="text-xs font-black uppercase tracking-[0.2em] text-gray-300 px-1">New Entry</h2>
            <ExpenseForm onAddExpense={addExpense}/>
          </section>

          <section className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2 flex flex-col gap-6">
              <h2 className="text-xs font-black uppercase tracking-[0.2em] text-gray-300 px-1">Transaction History</h2>
              <ExpenseList expenses={expenses} onDelete={deleteExpense}/>
            </div>
            
            <div className="flex flex-col gap-6">
              <h2 className="text-xs font-black uppercase tracking-[0.2em] text-gray-300 px-1">Financial Summary</h2>
              <SummaryPanel expenses={expenses}/>
            </div>
          </section>
        </main>
      </div>
    </div>
  )
}

export default App
