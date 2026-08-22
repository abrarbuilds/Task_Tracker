export default function FilterTabs({ currentFilter, setFilter, counts }) {
  const tabs = [
    { id: 'ALL', label: 'ALL', count: counts.total },
    { id: 'PENDING', label: 'PENDING', count: counts.pending },
    { id: 'COMPLETED', label: 'COMPLETED', count: counts.completed }
  ];

  return (
    <div className="filter-tabs">
      {tabs.map(tab => (
        <button
          key={tab.id}
          className={`filter-tab ${currentFilter === tab.id ? 'active' : ''}`}
          onClick={() => setFilter(tab.id)}
        >
          {tab.label} ({tab.count})
        </button>
      ))}
    </div>
  );
}

