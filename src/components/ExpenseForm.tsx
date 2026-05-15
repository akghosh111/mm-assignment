import { useState } from "react"
import type { Expense } from "../types/expense"

type ExpenseformProps = {
    onAddExpense : (expense : Expense) => void
}

const ExpenseForm = ({ onAddExpense } : ExpenseformProps) => {
    const [name, setName] = useState("");
    const [amount, setAmount] = useState("");
    const [category, setCategory] = useState("");

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        
        if (!name || !amount || !category) {
            alert("Please fill all fields");
            return;
        }

        const newExpense: Expense = {
            id: crypto.randomUUID(),
            name,
            amount: Number(amount),
            category,
            createdAt: new Date().toISOString(),
        };

        onAddExpense(newExpense);
        setName("");
        setAmount("");
        setCategory("");
    };

  return (
    <form 
        onSubmit={handleSubmit}
        className="w-full max-w-4xl bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex flex-col md:flex-row items-end gap-4"
    >
      <div className="flex-1 flex flex-col gap-1 w-full">
        <label className="text-xs font-bold text-gray-400 uppercase px-1">Expense name</label>
        <input
            type="text"
            placeholder="e.g. Starbucks"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full px-4 py-3 bg-gray-50 border-none rounded-xl focus:ring-2 focus:ring-[#09ce91] transition-all outline-none"
        />
      </div>

      <div className="flex-1 flex flex-col gap-1 w-full">
        <label className="text-xs font-bold text-gray-400 uppercase px-1">Amount (₹)</label>
        <input
            type="number"
            placeholder="0.00"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className="w-full px-4 py-3 bg-gray-50 border-none rounded-xl focus:ring-2 focus:ring-[#09ce91] transition-all outline-none"
        />
      </div>

      <div className="flex-1 flex flex-col gap-1 w-full">
        <label className="text-xs font-bold text-gray-400 uppercase px-1">Category</label>
        <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full px-4 py-3 bg-gray-50 border-none rounded-xl focus:ring-2 focus:ring-[#09ce91] transition-all outline-none appearance-none cursor-pointer"
        >
            <option value="" disabled>Select</option>
            <option value="Food">Food</option>
            <option value="Travel">Travel</option>
            <option value="Utilities">Utilities</option>
            <option value="Marketing">Marketing</option>
            <option value="Other">Other</option>
        </select>
      </div>

      <button 
        type="submit"
        className="px-8 py-3 bg-[#09ce91] text-black font-bold rounded-xl hover:opacity-90 transition-all active:scale-95 shadow-lg shadow-[#09ce91]/20 h-13 min-w-35"
      >
        Add Expense
      </button>
    </form>
  )
}

export default ExpenseForm
