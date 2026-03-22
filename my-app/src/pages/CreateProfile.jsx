import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

export default function CreateProfile({ user }) {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: user?.name || "",
    email: user?.email || "",
    github: "",
    linkedin: "",
    bio: "",
    skills: ""
  });
  const [video, setVideo] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [uploadProgress, setUploadProgress] = useState(0);

  const API_URL = 'http://172.28.110.8:5000/api'; // Direct URL

  const styles = {
    container: {
      minHeight: 'calc(100vh - 80px)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '2rem',
      background: '#f9fafb'
    },
    card: {
      background: 'white',
      padding: '2.5rem',
      borderRadius: '1.5rem',
      boxShadow: '0 20px 40px rgba(0,0,0,0.05)',
      width: '100%',
      maxWidth: '600px'
    },
    title: {
      fontSize: '1.8rem',
      color: '#1f2937',
      marginBottom: '0.5rem'
    },
    subtitle: {
      color: '#6b7280',
      marginBottom: '2rem'
    },
    input: {
      width: '100%',
      padding: '0.875rem',
      marginBottom: '1rem',
      border: '1px solid #e5e7eb',
      borderRadius: '0.5rem',
      fontSize: '1rem',
      outline: 'none'
    },
    textarea: {
      width: '100%',
      padding: '0.875rem',
      marginBottom: '1rem',
      border: '1px solid #e5e7eb',
      borderRadius: '0.5rem',
      fontSize: '1rem',
      outline: 'none',
      fontFamily: 'inherit',
      resize: 'vertical'
    },
    fileInput: {
      marginBottom: '1rem'
    },
    fileLabel: {
      display: 'block',
      padding: '0.875rem',
      background: '#f9fafb',
      border: '2px dashed #e5e7eb',
      borderRadius: '0.5rem',
      textAlign: 'center',
      cursor: 'pointer',
      color: '#6b7280'
    },
    button: {
      width: '100%',
      padding: '0.875rem',
      background: '#2563eb',
      color: 'white',
      border: 'none',
      borderRadius: '0.5rem',
      fontSize: '1rem',
      fontWeight: '600',
      cursor: 'pointer',
      transition: 'background 0.3s'
    },
    buttonDisabled: {
      background: '#9ca3af',
      cursor: 'not-allowed'
    },
    error: {
      background: '#fee2e2',
      color: '#dc2626',
      padding: '0.75rem',
      borderRadius: '0.5rem',
      marginBottom: '1rem',
      fontSize: '0.875rem'
    },
    progressBar: {
      width: '100%',
      height: '4px',
      background: '#e5e7eb',
      borderRadius: '2px',
      marginTop: '0.5rem',
      overflow: 'hidden'
    },
    progressFill: {
      height: '100%',
      background: '#2563eb',
      transition: 'width 0.3s',
      width: `${uploadProgress}%`
    }
  };

  const handleSubmit = async () => {
    setLoading(true);
    setError("");
    setUploadProgress(0);

    try {
      const token = localStorage.getItem("token");
      
      if (!token) {
        setError("Please login first");
        navigate("/login");
        return;
      }

      const formData = new FormData();
      formData.append("name", form.name);
      formData.append("email", form.email);
      formData.append("github", form.github);
      formData.append("linkedin", form.linkedin);
      formData.append("bio", form.bio);
      formData.append("skills", form.skills);
      
      if (video) {
        console.log("Appending video file:", video.name, video.type, video.size);
        formData.append("video", video);
      } else {
        console.log("No video file selected");
      }

      console.log("Sending profile data...");

      const response = await axios.post(
        `${API_URL}/profile/create`,
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
            "Authorization": `Bearer ${token}`
          },
          onUploadProgress: (progressEvent) => {
            const percentCompleted = Math.round((progressEvent.loaded * 100) / progressEvent.total);
            setUploadProgress(percentCompleted);
          }
        }
      );

      console.log("Response:", response.data);
      
      if (response.data.id) {
        navigate(`/portfolio/${response.data.id}`);
      } else {
        setError("No profile ID returned");
      }
      
    } catch (err) {
      console.error("Error creating profile:", err);
      setError(err.response?.data?.error || "Error creating profile. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h1 style={styles.title}>Create Your Portfolio</h1>
        <p style={styles.subtitle}>Showcase your skills and personality</p>

        {error && <div style={styles.error}>{error}</div>}

        <input
          style={styles.input}
          placeholder="Full Name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          required
        />

        <input
          style={styles.input}
          placeholder="Email"
          type="email"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          required
        />

        <input
          style={styles.input}
          placeholder="GitHub URL"
          value={form.github}
          onChange={(e) => setForm({ ...form, github: e.target.value })}
        />

        <input
          style={styles.input}
          placeholder="LinkedIn URL"
          value={form.linkedin}
          onChange={(e) => setForm({ ...form, linkedin: e.target.value })}
        />

        <textarea
          style={styles.textarea}
          placeholder="Bio / About Me"
          rows="4"
          value={form.bio}
          onChange={(e) => setForm({ ...form, bio: e.target.value })}
        />

        <input
          style={styles.input}
          placeholder="Skills (comma separated)"
          value={form.skills}
          onChange={(e) => setForm({ ...form, skills: e.target.value })}
        />

        <div style={styles.fileInput}>
          <label style={styles.fileLabel}>
            📹 {video ? video.name : "Upload Video Resume (MP4, WebM, etc.)"}
            <input
              type="file"
              accept="video/*"
              style={{ display: 'none' }}
              onChange={(e) => {
                const file = e.target.files[0];
                console.log("File selected:", file);
                setVideo(file);
              }}
            />
          </label>
          {video && (
            <div>
              <small style={{ color: '#6b7280' }}>
                {Math.round(video.size / 1024 / 1024)} MB - {video.type}
              </small>
              {uploadProgress > 0 && uploadProgress < 100 && (
                <div style={styles.progressBar}>
                  <div style={styles.progressFill}></div>
                </div>
              )}
            </div>
          )}
        </div>

        <button
          onClick={handleSubmit}
          disabled={loading}
          style={{
            ...styles.button,
            ...(loading ? styles.buttonDisabled : {})
          }}
        >
          {loading ? `Uploading ${uploadProgress}%...` : "Generate Portfolio →"}
        </button>
      </div>
    </div>
  );
}