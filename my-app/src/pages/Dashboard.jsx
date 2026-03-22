import { useEffect, useState } from "react";
import axios from "axios";

export default function Dashboard({ user }) {
  const [stats, setStats] = useState({
    totalViews: 0,
    profileCount: 0,
    userProfiles: []
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Use your computer's IP address
  const API_URL = 'http://172.28.110.8:5000/api';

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
    statsGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
      gap: '1.5rem',
      marginBottom: '2rem'
    },
    statCard: {
      background: 'white',
      padding: '1.5rem',
      borderRadius: '1rem',
      boxShadow: '0 2px 4px rgba(0,0,0,0.05)'
    },
    statValue: {
      fontSize: '2.5rem',
      fontWeight: 'bold',
      color: '#2563eb',
      marginBottom: '0.5rem'
    },
    statLabel: {
      color: '#6b7280'
    },
    profilesList: {
      background: 'white',
      borderRadius: '1rem',
      overflow: 'hidden',
      boxShadow: '0 2px 4px rgba(0,0,0,0.05)'
    },
    profileItem: {
      padding: '1rem',
      borderBottom: '1px solid #e5e7eb',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center'
    },
    profileName: {
      fontWeight: '500',
      color: '#1f2937'
    },
    profileViews: {
      color: '#6b7280',
      fontSize: '0.875rem'
    },
    error: {
      background: '#fee2e2',
      color: '#dc2626',
      padding: '1rem',
      borderRadius: '0.5rem',
      marginBottom: '1rem',
      textAlign: 'center'
    },
    loading: {
      textAlign: 'center',
      padding: '4rem',
      color: '#6b7280'
    }
  };

  useEffect(() => {
    const fetchStats = async () => {
      try {
        setLoading(true);
        setError("");
        
        const token = localStorage.getItem("token");
        
        if (!token) {
          setError("Please login to view dashboard");
          setLoading(false);
          return;
        }
        
        console.log("Fetching stats from:", `${API_URL}/profile/stats`);
        
        const res = await axios.get(`${API_URL}/profile/stats`, {
          headers: { 
            Authorization: `Bearer ${token}` 
          },
          timeout: 10000 // 10 second timeout
        });
        
        console.log("Stats response:", res.data);
        setStats(res.data);
        
      } catch (err) {
        console.error("Error fetching stats:", err);
        
        if (err.code === "ECONNREFUSED") {
          setError("Cannot connect to backend server. Make sure it's running on port 5000");
        } else if (err.response?.status === 401) {
          setError("Session expired. Please login again.");
          localStorage.removeItem("token");
          localStorage.removeItem("user");
        } else {
          setError(err.response?.data?.error || "Failed to load dashboard data");
        }
      } finally {
        setLoading(false);
      }
    };
    
    fetchStats();
  }, []);

  if (loading) {
    return (
      <div style={styles.container}>
        <div style={styles.loading}>Loading dashboard...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div style={styles.container}>
        <div style={styles.error}>{error}</div>
      </div>
    );
  }

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h1 style={styles.title}>Welcome back, {user?.name || "User"}!</h1>
        <p style={styles.subtitle}>Here's an overview of your portfolio performance</p>
      </div>

      <div style={styles.statsGrid}>
        <div style={styles.statCard}>
          <div style={styles.statValue}>{stats.totalViews || 0}</div>
          <div style={styles.statLabel}>Total Profile Views</div>
        </div>
        <div style={styles.statCard}>
          <div style={styles.statValue}>{stats.profileCount || 0}</div>
          <div style={styles.statLabel}>Profiles Created</div>
        </div>
      </div>

      {stats.userProfiles?.length > 0 ? (
        <div>
          <h2 style={{ marginBottom: '1rem', fontSize: '1.3rem', color: '#1f2937' }}>
            Your Profiles
          </h2>
          <div style={styles.profilesList}>
            {stats.userProfiles.map((profile) => (
              <div key={profile._id} style={styles.profileItem}>
                <div>
                  <div style={styles.profileName}>{profile.name}</div>
                  <div style={styles.profileViews}>{profile.views} views</div>
                </div>
                <a
                  href={`/portfolio/${profile._id}`}
                  style={{ color: '#2563eb', textDecoration: 'none' }}
                >
                  View →
                </a>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div style={{ textAlign: 'center', padding: '2rem', color: '#6b7280' }}>
          <p>You haven't created any profiles yet.</p>
          <a href="/create" style={{ color: '#2563eb', textDecoration: 'none' }}>
            Create your first profile →
          </a>
        </div>
      )}
    </div>
  );
}