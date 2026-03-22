import { useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();

  const styles = {
    container: {
      minHeight: 'calc(100vh - 80px)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '2rem'
    },
    content: {
      maxWidth: '1000px',
      textAlign: 'center',
      background: 'white',
      padding: '4rem',
      borderRadius: '2rem',
      boxShadow: '0 20px 40px rgba(0,0,0,0.05)',
      animation: 'fadeInUp 0.6s ease-out'
    },
    title: {
      fontSize: '3rem',
      color: '#1f2937',
      marginBottom: '1rem',
      lineHeight: '1.2'
    },
    gradient: {
      background: 'linear-gradient(135deg, #2563eb 0%, #4f46e5 100%)',
      WebkitBackgroundClip: 'text',
      WebkitTextFillColor: 'transparent'
    },
    subtitle: {
      fontSize: '1.2rem',
      color: '#6b7280',
      marginBottom: '3rem',
      lineHeight: '1.6'
    },
    features: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
      gap: '2rem',
      marginBottom: '3rem'
    },
    feature: {
      padding: '1.5rem',
      background: '#f9fafb',
      borderRadius: '1rem',
      transition: 'transform 0.3s'
    },
    featureIcon: {
      fontSize: '2.5rem',
      display: 'block',
      marginBottom: '1rem'
    },
    featureTitle: {
      fontSize: '1.2rem',
      fontWeight: '600',
      color: '#1f2937',
      marginBottom: '0.5rem'
    },
    featureDesc: {
      fontSize: '0.9rem',
      color: '#6b7280'
    },
    button: {
      background: '#2563eb',
      color: 'white',
      border: 'none',
      padding: '1rem 2rem',
      fontSize: '1.1rem',
      borderRadius: '0.75rem',
      cursor: 'pointer',
      fontWeight: '600',
      transition: 'all 0.3s'
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.content}>
        <h1 style={styles.title}>
          Build Your <span style={styles.gradient}>Smart Portfolio</span>
        </h1>
        
        <p style={styles.subtitle}>
          Create a professional portfolio with video resume, QR networking, 
          and real-time profile tracking. Stand out at every event.
        </p>

        <div style={styles.features}>
          <div style={styles.feature}>
            <span style={styles.featureIcon}>🎥</span>
            <h3 style={styles.featureTitle}>Video Resume</h3>
            <p style={styles.featureDesc}>Record or upload your introduction video</p>
          </div>
          <div style={styles.feature}>
            <span style={styles.featureIcon}>📱</span>
            <h3 style={styles.featureTitle}>QR Code Sharing</h3>
            <p style={styles.featureDesc}>Share your portfolio instantly</p>
          </div>
          <div style={styles.feature}>
            <span style={styles.featureIcon}>📊</span>
            <h3 style={styles.featureTitle}>Analytics</h3>
            <p style={styles.featureDesc}>Track profile views and engagement</p>
          </div>
          <div style={styles.feature}>
            <span style={styles.featureIcon}>🔐</span>
            <h3 style={styles.featureTitle}>Secure Access</h3>
            <p style={styles.featureDesc}>Role-based admin and user access</p>
          </div>
        </div>

        <button 
          onClick={() => navigate("/login")}
          style={styles.button}
          onMouseEnter={(e) => e.target.style.transform = 'scale(1.05)'}
          onMouseLeave={(e) => e.target.style.transform = 'scale(1)'}
        >
          Get Started Now →
        </button>
      </div>
    </div>
  );
}