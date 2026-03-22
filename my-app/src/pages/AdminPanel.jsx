import { useEffect, useState } from "react";
import axios from "axios";

export default function AdminPanel({ user }) {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  const styles = {
    container: {
      minHeight: 'calc(100vh - 80px)',
      padding: '2rem',
      background: '#f9fafb'
    },
    header: {
      marginBottom: '2rem'
    },
    title: {
      fontSize: '2rem',
      color: '#1f2937',
      marginBottom: '0.5rem'
    },
    subtitle: {
      color: '#6b7280'
    },
    table: {
      background: 'white',
      borderRadius: '1rem',
      overflow: 'hidden',
      boxShadow: '0 2px 4px rgba(0,0,0,0.05)',
      width: '100%'
    },
    th: {
      textAlign: 'left',
      padding: '1rem',
      background: '#f9fafb',
      fontWeight: '600',
      color: '#1f2937'
    },
    td: {
      padding: '1rem',
      borderBottom: '1px solid #e5e7eb'
    },
    roleBadge: {
      display: 'inline-block',
      padding: '0.2rem 0.6rem',
      borderRadius: '1rem',
      fontSize: '0.75rem',
      fontWeight: '500'
    },
    adminBadge: {
      background: '#fee2e2',
      color: '#dc2626'
    },
    userBadge: {
      background: '#e0e7ff',
      color: '#4f46e5'
    }
  };

  useEffect(() => {
    if (user?.role !== 'admin') return;

    const fetchUsers = async () => {
      try {
        const token = localStorage.getItem("token");
        const res = await axios.get("http://localhost:5000/api/admin/users", {
          headers: { Authorization: `Bearer ${token}` }
        });
        setUsers(res.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchUsers();
  }, [user]);

  if (user?.role !== 'admin') {
    return (
      <div style={styles.container}>
        <div style={{ textAlign: 'center', padding: '4rem', color: '#dc2626' }}>
          Access Denied. Admin only.
        </div>
      </div>
    );
  }

  if (loading) {
    return (
      <div style={styles.container}>
        <div style={{ textAlign: 'center', padding: '4rem' }}>Loading...</div>
      </div>
    );
  }

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h1 style={styles.title}>Admin Panel</h1>
        <p style={styles.subtitle}>Manage users and monitor platform activity</p>
      </div>

      <table style={styles.table}>
        <thead>
          <tr>
            <th style={styles.th}>Name</th>
            <th style={styles.th}>Email</th>
            <th style={styles.th}>Role</th>
            <th style={styles.th}>Joined</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user) => (
            <tr key={user._id}>
              <td style={styles.td}>{user.name}</td>
              <td style={styles.td}>{user.email}</td>
              <td style={styles.td}>
                <span style={{
                  ...styles.roleBadge,
                  ...(user.role === 'admin' ? styles.adminBadge : styles.userBadge)
                }}>
                  {user.role || 'user'}
                </span>
              </td>
              <td style={styles.td}>{new Date(user.createdAt).toLocaleDateString()}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}