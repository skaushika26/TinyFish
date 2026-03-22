import { Link, useNavigate } from "react-router-dom";

export default function Navbar({ user, setUser }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    setUser(null);
    navigate("/");
  };

  const styles = {
    nav: {
      background: 'white',
      padding: '1rem 2rem',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      boxShadow: '0 2px 10px rgba(0,0,0,0.05)',
      position: 'sticky',
      top: 0,
      zIndex: 1000
    },
    logo: {
      fontSize: '1.5rem',
      fontWeight: 'bold',
      color: '#2563eb',
      cursor: 'pointer'
    },
    links: {
      display: 'flex',
      gap: '2rem',
      alignItems: 'center'
    },
    link: {
      textDecoration: 'none',
      color: '#4b5563',
      fontWeight: '500',
      transition: 'color 0.3s'
    },
    button: {
      background: '#2563eb',
      color: 'white',
      border: 'none',
      padding: '0.5rem 1.5rem',
      borderRadius: '0.5rem',
      cursor: 'pointer',
      fontWeight: '500',
      transition: 'background 0.3s'
    },
    userInfo: {
      display: 'flex',
      alignItems: 'center',
      gap: '1rem'
    },
    avatar: {
      width: '32px',
      height: '32px',
      borderRadius: '50%',
      background: '#2563eb',
      color: 'white',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontWeight: 'bold'
    }
  };

  return (
    <nav style={styles.nav}>
      <div style={styles.logo} onClick={() => navigate("/")}>
        ✨ ConnectFolio
      </div>
      <div style={styles.links}>
        <Link to="/" style={styles.link}>Home</Link>
        {user && (
          <>
            <Link to="/create" style={styles.link}>Create Profile</Link>
            <Link to="/dashboard" style={styles.link}>Dashboard</Link>
            {user.role === 'admin' && (
              <Link to="/admin" style={styles.link}>Admin</Link>
            )}
          </>
        )}
        {user ? (
          <div style={styles.userInfo}>
            <div style={styles.avatar}>
              {user.name?.charAt(0).toUpperCase()}
            </div>
            <button onClick={handleLogout} style={styles.button}>
              Logout
            </button>
          </div>
        ) : (
          <Link to="/login" style={styles.button}>Login</Link>
        )}
      </div>
    </nav>
  );
}