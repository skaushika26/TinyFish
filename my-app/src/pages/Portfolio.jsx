import { useEffect, useState } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";
import QRCodeDisplay from "../components/QRCodeDisplay";

export default function Portfolio() {
  const { id } = useParams();
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Use your computer's IP address
  const API_URL = 'http://172.28.110.8:5000/api';
  const PORTFOLIO_BASE_URL = 'http://172.28.110.8:5173'; // ← ADD THIS for QR

  const styles = {
    container: {
      minHeight: 'calc(100vh - 80px)',
      padding: '2rem',
      background: '#f9fafb'
    },
    card: {
      maxWidth: '900px',
      margin: '0 auto',
      background: 'white',
      borderRadius: '1.5rem',
      overflow: 'hidden',
      boxShadow: '0 20px 40px rgba(0,0,0,0.05)'
    },
    header: {
      background: 'linear-gradient(135deg, #2563eb 0%, #4f46e5 100%)',
      padding: '3rem',
      textAlign: 'center',
      color: 'white'
    },
    avatar: {
      width: '100px',
      height: '100px',
      background: 'white',
      borderRadius: '50%',
      margin: '0 auto 1rem',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: '2.5rem',
      color: '#2563eb',
      fontWeight: 'bold'
    },
    name: {
      fontSize: '2rem',
      marginBottom: '0.5rem'
    },
    email: {
      opacity: '0.9'
    },
    content: {
      padding: '2.5rem'
    },
    section: {
      marginBottom: '2rem'
    },
    sectionTitle: {
      fontSize: '1.3rem',
      color: '#1f2937',
      marginBottom: '1rem',
      fontWeight: '600'
    },
    bio: {
      color: '#4b5563',
      lineHeight: '1.6'
    },
    skills: {
      display: 'flex',
      flexWrap: 'wrap',
      gap: '0.5rem'
    },
    skill: {
      background: '#eef2ff',
      color: '#2563eb',
      padding: '0.3rem 0.8rem',
      borderRadius: '1rem',
      fontSize: '0.875rem'
    },
    links: {
      display: 'flex',
      gap: '1rem',
      marginBottom: '2rem'
    },
    link: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: '0.5rem',
      padding: '0.5rem 1rem',
      background: '#f3f4f6',
      borderRadius: '0.5rem',
      textDecoration: 'none',
      color: '#4b5563'
    },
    video: {
      width: '100%',
      borderRadius: '0.75rem',
      boxShadow: '0 4px 6px rgba(0,0,0,0.05)'
    },
    stats: {
      display: 'flex',
      justifyContent: 'center',
      gap: '2rem',
      marginTop: '2rem'
    },
    stat: {
      textAlign: 'center'
    },
    statNumber: {
      fontSize: '2rem',
      fontWeight: 'bold',
      color: '#2563eb'
    },
    statLabel: {
      color: '#6b7280',
      fontSize: '0.875rem'
    },
    error: {
      textAlign: 'center',
      padding: '2rem',
      color: '#dc2626'
    },
    loading: {
      textAlign: 'center',
      padding: '2rem',
      color: '#6b7280'
    }
  };

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        setLoading(true);
        setError("");
        console.log("Fetching profile for ID:", id);
        console.log("API URL:", `${API_URL}/profile/${id}`);
        
        const res = await axios.get(`${API_URL}/profile/${id}`);
        console.log("Profile data:", res.data);
        setProfile(res.data);
        
        // Track view
        await axios.post(`${API_URL}/profile/track/${id}`);
        console.log("View tracked");
        
      } catch (err) {
        console.error("Error fetching profile:", err);
        
        if (err.code === "ECONNREFUSED") {
          setError("Cannot connect to backend server. Make sure it's running on port 5000");
        } else if (err.response?.status === 404) {
          setError("Profile not found");
        } else {
          setError(err.response?.data?.error || "Failed to load profile");
        }
      } finally {
        setLoading(false);
      }
    };
    
    if (id) {
      fetchProfile();
    } else {
      setError("Invalid profile ID");
      setLoading(false);
    }
  }, [id]);

  if (loading) {
    return (
      <div style={styles.container}>
        <div style={styles.loading}>Loading profile...</div>
      </div>
    );
  }

  if (error || !profile) {
    return (
      <div style={styles.container}>
        <div style={styles.error}>{error || "Profile not found"}</div>
      </div>
    );
  }

  // FIX: Force QR code to use IP address instead of localhost
  const qrUrl = `${PORTFOLIO_BASE_URL}/portfolio/${id}`;
  console.log("QR URL (IP-based):", qrUrl);
  console.log("Current URL (window):", window.location.href);

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <div style={styles.header}>
          <div style={styles.avatar}>
            {profile.name?.charAt(0).toUpperCase()}
          </div>
          <h1 style={styles.name}>{profile.name}</h1>
          <p style={styles.email}>{profile.email}</p>
        </div>

        <div style={styles.content}>
          <div style={styles.links}>
            {profile.github && (
              <a href={profile.github} target="_blank" rel="noopener noreferrer" style={styles.link}>
                💻 GitHub
              </a>
            )}
            {profile.linkedin && (
              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" style={styles.link}>
                🔗 LinkedIn
              </a>
            )}
          </div>

          {profile.bio && (
            <div style={styles.section}>
              <h3 style={styles.sectionTitle}>About Me</h3>
              <p style={styles.bio}>{profile.bio}</p>
            </div>
          )}

          {profile.skills && (
            <div style={styles.section}>
              <h3 style={styles.sectionTitle}>Skills</h3>
              <div style={styles.skills}>
                {profile.skills.split(',').map((skill, i) => (
                  <span key={i} style={styles.skill}>{skill.trim()}</span>
                ))}
              </div>
            </div>
          )}

          {profile.videoUrl && (
            <div style={styles.section}>
              <h3 style={styles.sectionTitle}>Video Introduction</h3>
              <video controls style={styles.video}>
                <source src={profile.videoUrl} type="video/mp4" />
                Your browser does not support the video tag.
              </video>
            </div>
          )}

          {/* QR CODE SECTION - NOW USING IP ADDRESS */}
          <QRCodeDisplay url={qrUrl} />

          <div style={styles.stats}>
            <div style={styles.stat}>
              <div style={styles.statNumber}>{profile.views || 0}</div>
              <div style={styles.statLabel}>Profile Views</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}