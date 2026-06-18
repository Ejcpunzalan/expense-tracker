const CATEGORIES = ["Food", "Transport", "Bills", "Shopping", "Other"];

const CATEGORY_COLORS = {
  Food: { bg: "#FEF3C7", text: "#B45309", dot: "#F59E0B" },
  Transport: { bg: "#DBEAFE", text: "#1E40AF", dot: "#3B82F6" },
  Bills: { bg: "#E0E7FF", text: "#3730A3", dot: "#6366F1" },
  Shopping: { bg: "#FCE7F3", text: "#9D174D", dot: "#EC4899" },
  Other: { bg: "#F3E8FF", text: "#6B21A8", dot: "#A855F7" },
};

function ExpenseItem({ expense, onDelete }) {
  const colors = CATEGORY_COLORS[expense.category] || CATEGORY_COLORS.Other;

  return (
    <div className="expense-item">
      <div className="expense-left">
        <span className="expense-dot" style={{ backgroundColor: colors.dot }} />
        <div className="expense-info">
          <span className="expense-title">{expense.title}</span>
          <div className="expense-meta">
            <span className="expense-category" style={{ backgroundColor: colors.bg, color: colors.text }}>
              {expense.category}
            </span>
            <span className="expense-date">{expense.date}</span>
          </div>
        </div>
      </div>
      <div className="expense-right">
        <span className="expense-amount">₱{expense.amount.toLocaleString()}</span>
        <button className="btn btn-icon" onClick={() => onDelete(expense.id)} title="Delete expense">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M3 6h18M8 6V4a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v2M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
          </svg>
        </button>
      </div>
    </div>
  );
}

function ExpenseList({ expenses, filter, setFilter, onDelete }) {
  return (
    <section className="section">
      <div className="section-header">
        <h2 className="section-title">Expenses</h2>
        <div className="filter-wrapper">
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="form-select form-select-sm"
          >
            <option>All</option>
            {CATEGORIES.map((cat) => (
              <option key={cat}>{cat}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="expense-list">
        {expenses.length === 0 ? (
          <div className="empty-state">
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="empty-icon">
              <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
            </svg>
            <p className="empty-text">No expenses yet</p>
            <p className="empty-hint">Add your first expense above</p>
          </div>
        ) : (
          expenses.map((expense) => (
            <ExpenseItem key={expense.id} expense={expense} onDelete={onDelete} />
          ))
        )}
      </div>
    </section>
  );
}

export default ExpenseList;
