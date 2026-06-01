import { useEffect, useMemo, useState } from "react";
import "./App.css";

function App() {
  const [expenses, setExpenses] = useState(() => {
    const saved = localStorage.getItem("expenses");
    return saved ? JSON.parse(saved) : [];
  });

  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("Food");
  const [budget, setBudget] = useState(10000);
  const [filter, setFilter] = useState("All");

  useEffect(() => {
    localStorage.setItem("expenses", JSON.stringify(expenses));
  }, [expenses]);

  const addExpense = () => {
    if (!title || !amount) return;

    const newExpense = {
      id: Date.now(),
      title,
      amount: Number(amount),
      category,
      date: new Date().toLocaleDateString(),
    };

    setExpenses([newExpense, ...expenses]);

    setTitle("");
    setAmount("");
  };

  const deleteExpense = (id) => {
    setExpenses(expenses.filter((expense) => expense.id !== id));
  };

  const totalExpenses = useMemo(() => {
    return expenses.reduce((total, expense) => total + expense.amount, 0);
  }, [expenses]);

  const remaining = budget - totalExpenses;

  const filteredExpenses =
    filter === "All"
      ? expenses
      : expenses.filter((expense) => expense.category === filter);

  return (
    <div className="app">
      <div className="container">
        <h1>💰 Expense Tracker</h1>

        <div className="budget-box">
          <label>Monthly Budget</label>

          <input
            type="number"
            value={budget}
            onChange={(e) => setBudget(Number(e.target.value))}
          />
        </div>

        <div className="summary">
          <div className="card">
            <h3>Budget</h3>
            <p>₱{budget}</p>
          </div>

          <div className="card">
            <h3>Expenses</h3>
            <p>₱{totalExpenses}</p>
          </div>

          <div className="card">
            <h3>Remaining</h3>
            <p className={remaining < 0 ? "danger" : "success"}>
              ₱{remaining}
            </p>
          </div>
        </div>

        <div className="form">
          <input
            type="text"
            placeholder="Expense name"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />

          <input
            type="number"
            placeholder="Amount"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
          />

          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option>Food</option>
            <option>Transport</option>
            <option>Bills</option>
            <option>Shopping</option>
            <option>Other</option>
          </select>

          <button onClick={addExpense}>Add Expense</button>
        </div>

        <div className="filter-box">
          <select value={filter} onChange={(e) => setFilter(e.target.value)}>
            <option>All</option>
            <option>Food</option>
            <option>Transport</option>
            <option>Bills</option>
            <option>Shopping</option>
            <option>Other</option>
          </select>
        </div>

        <div className="expense-list">
          {filteredExpenses.length === 0 ? (
            <p className="empty">No expenses yet.</p>
          ) : (
            filteredExpenses.map((expense) => (
              <div className="expense-item" key={expense.id}>
                <div>
                  <h3>{expense.title}</h3>
                  <p>{expense.category}</p>
                  <small>{expense.date}</small>
                </div>

                <div className="right-side">
                  <strong>₱{expense.amount}</strong>

                  <button onClick={() => deleteExpense(expense.id)}>
                    Delete
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

export default App;