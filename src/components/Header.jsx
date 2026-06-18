function Header() {
  return (
    <header className="header">
      <div className="header-icon">
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="10" />
          <path d="M8 12h8" />
          <path d="M12 8v8" />
        </svg>
      </div>
      <div>
        <h1 className="header-title">Expense Tracker</h1>
        <p className="header-subtitle">Keep track of your spending</p>
      </div>
    </header>
  );
}

export default Header;
