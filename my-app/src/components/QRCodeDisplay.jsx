import { QRCodeCanvas } from "qrcode.react";

export default function QRCodeDisplay({ url }) {
  const styles = {
    container: {
      textAlign: 'center',
      marginTop: '2rem',
      padding: '1.5rem',
      background: '#f9fafb',
      borderRadius: '1rem'
    },
    title: {
      fontSize: '1.2rem',
      fontWeight: '600',
      color: '#1f2937',
      marginBottom: '1rem'
    },
    qrCode: {
      background: 'white',
      padding: '1rem',
      borderRadius: '0.5rem',
      display: 'inline-block',
      boxShadow: '0 2px 4px rgba(0,0,0,0.05)'
    },
    text: {
      marginTop: '0.75rem',
      color: '#6b7280',
      fontSize: '0.875rem'
    }
  };

  if (!url) {
    return (
      <div style={styles.container}>
        <div style={styles.title}>Share Your Profile</div>
        <div style={styles.qrCode}>
          <p>Loading QR Code...</p>
        </div>
      </div>
    );
  }

  return (
    <div style={styles.container}>
      <div style={styles.title}>Share Your Profile</div>
      <div style={styles.qrCode}>
        <QRCodeCanvas value={url} size={180} level="H" />
      </div>
      <p style={styles.text}>Scan to connect instantly</p>
    </div>
  );
}