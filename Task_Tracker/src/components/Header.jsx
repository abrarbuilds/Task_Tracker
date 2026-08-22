export default function Header({ totalTasks }) {
  return (
    <header className="header-container">
      <div className="header-title">
        <h1>Field Log</h1>
        <p>A running record of what's done and what isn't.</p>
      </div>
      <div className="header-count">
        ENTRY COUNT: {totalTasks.toString().padStart(2, '0')}
      </div>
    </header>
  );
}

