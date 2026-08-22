import { Link } from 'react-router-dom';

export default function Navbar() {
  return (
    <nav style={{
      display: 'flex', 
      gap: '20px', 
      marginBottom: '20px', 
      borderBottom: '1px solid var(--border-color)', 
      paddingBottom: '10px'
    }}>
      <Link to="/" style={linkStyle}>Dashboard</Link>
      <Link to="/tasks" style={linkStyle}>All Tasks</Link>
      <Link to="/about" style={linkStyle}>About</Link>
    </nav>
  );
}

const linkStyle = {
  fontFamily: 'var(--font-mono)',
  fontSize: '0.9rem',
  textTransform: 'uppercase',
  textDecoration: 'none',
  color: 'var(--text-main)',
  fontWeight: 'bold'
};

