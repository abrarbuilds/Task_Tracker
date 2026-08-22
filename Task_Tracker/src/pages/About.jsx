export default function About() {
  return (
    <div style={{ backgroundColor: 'var(--card-bg)', padding: '30px', border: '1px solid var(--border-color)' }}>
      <h1 style={{ fontFamily: 'var(--font-serif)', marginBottom: '20px' }}>About Task Tracker</h1>
      <p style={{ marginBottom: '15px', lineHeight: '1.6', color: '#555' }}>
        This is a robust Task Tracker application built with React and React Router. 
        It demonstrates modern React practices including Context API for global state management, 
        component-based architecture, dynamic routing, and data persistence using browser local storage.
      </p>
      <h3 style={{ fontFamily: 'var(--font-serif)', marginTop: '25px', marginBottom: '10px' }}>Features</h3>
      <ul style={{ marginLeft: '20px', color: '#555', lineHeight: '1.6' }}>
        <li>Full CRUD (Create, Read, Update, Delete) task operations</li>
        <li>Dynamic routing for individual task details</li>
        <li>Persistent data storage across sessions</li>
        <li>Clean, responsive UI based on the "Field Log" design</li>
        <li>Task filtering and statistics</li>
      </ul>
    </div>
  );
}

