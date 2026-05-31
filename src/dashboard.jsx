import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const navigate = useNavigate();

  const accessToken = localStorage.getItem("accessToken");
  const refreshToken = localStorage.getItem("refreshToken");
  const sessionId = localStorage.getItem("sessionId");

  function handleLogout() {
    localStorage.removeItem("accessToken");
    localStorage.removeItem("refreshToken");
    localStorage.removeItem("sessionId");

    navigate("/login");
  }

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h1>Dashboard</h1>
        <p>Login successful.</p>

        <h3>Session ID</h3>
        <p style={styles.code}>{sessionId || "No session id"}</p>

        <h3>Access Token</h3>
        <p style={styles.code}>
          {accessToken ? accessToken.slice(0, 100) + "..." : "No access token"}
        </p>

        <h3>Refresh Token</h3>
        <p style={styles.code}>
          {refreshToken ? refreshToken.slice(0, 100) + "..." : "No refresh token"}
        </p>

        <button style={styles.button} onClick={handleLogout}>
          Logout
        </button>
      </div>
    </div>
  );
}

const styles = {
  container: {
    minHeight: "100vh",
    background: "#f1f5f9",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontFamily: "Arial",
  },
  card: {
    width: "650px",
    background: "#fff",
    padding: "28px",
    borderRadius: "16px",
    boxShadow: "0 20px 50px rgba(0,0,0,0.12)",
  },
  code: {
    background: "#f3f4f6",
    padding: "12px",
    borderRadius: "8px",
    wordBreak: "break-all",
    fontSize: "13px",
  },
  button: {
    marginTop: "20px",
    padding: "12px 18px",
    border: "none",
    borderRadius: "8px",
    background: "#dc2626",
    color: "#fff",
    fontWeight: "700",
    cursor: "pointer",
  },
};