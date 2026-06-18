function SummaryCards({ budget, totalExpenses, remaining }) {
  return (
    <div className="summary">
      <div className="card card-budget">
        <div className="card-icon card-icon-budget">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <rect x="2" y="6" width="20" height="12" rx="2" />
            <circle cx="12" cy="12" r="2" />
          </svg>
        </div>
        <span className="card-label">Budget</span>
        <span className="card-value">₱{budget.toLocaleString()}</span>
      </div>

      <div className="card card-expenses">
        <div className="card-icon card-icon-expenses">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
          </svg>
        </div>
        <span className="card-label">Expenses</span>
        <span className="card-value">₱{totalExpenses.toLocaleString()}</span>
      </div>

      <div className={`card ${remaining < 0 ? 'card-danger' : 'card-remaining'}`}>
        <div className={`card-icon ${remaining < 0 ? 'card-icon-danger' : 'card-icon-remaining'}`}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
          </svg>
        </div>
        <span className="card-label">Remaining</span>
        <span className={`card-value ${remaining < 0 ? 'text-danger' : 'text-success'}`}>
          ₱{remaining.toLocaleString()}
        </span>
      </div>
    </div>
  );
}

export default SummaryCards;
