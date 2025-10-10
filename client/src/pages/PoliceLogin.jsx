import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function PoliceLoginPage() {
  const [form, setForm] = useState({ policeId: "", password: "" });
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Add police authentication logic here
    navigate("/policedashboard"); // Example route after login
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "linear-gradient(135deg, #f87171 0%, #fb923c 100%)",
      }}
    >
      <form
        onSubmit={handleSubmit}
        style={{
          background: "#fff",
          padding: "36px 32px",
          borderRadius: "16px",
          boxShadow: "0 6px 24px rgba(0,0,0,0.10)",
          minWidth: "360px",
          display: "flex",
          flexDirection: "column",
          gap: "18px",
        }}
      >
        <h2
          style={{
            textAlign: "center",
            marginBottom: "10px",
            color: "#dc2626",
            fontWeight: 700,
            fontSize: "2rem",
            letterSpacing: "1px",
          }}
        >
          Police Login
        </h2>
        <input
          type="text"
          name="policeId"
          placeholder="Police ID"
          value={form.policeId}
          onChange={handleChange}
          required
          style={{
            padding: "12px",
            borderRadius: "8px",
            border: "1px solid #fecaca",
            fontSize: "1rem",
            outline: "none",
          }}
        />
        <input
          type="password"
          name="password"
          placeholder="Password"
          value={form.password}
          onChange={handleChange}
          required
          style={{
            padding: "12px",
            borderRadius: "8px",
            border: "1px solid #fecaca",
            fontSize: "1rem",
            outline: "none",
          }}
        />
        <button
          type="submit"
          style={{
            padding: "12px",
            borderRadius: "8px",
            background: "linear-gradient(90deg, #dc2626 0%, #fb923c 100%)",
            color: "#fff",
            fontWeight: 700,
            fontSize: "1.1rem",
            border: "none",
            cursor: "pointer",
            marginTop: "8px",
            boxShadow: "0 2px 8px rgba(220,38,38,0.08)",
            transition: "background 0.2s",
          }}
        >
          Login
        </button>

        {/* Back to user login option */}
        <div style={{ textAlign: "center", marginTop: "12px" }}>
          <button
            type="button"
            onClick={() => navigate("/")}
            style={{
              background: "none",
              border: "none",
              color: "#2563eb",
              textDecoration: "underline",
              cursor: "pointer",
              fontWeight: 600,
              fontSize: "1rem",
              padding: 0,
            }}
          >
            Back to User Login
          </button>
        </div>
      </form>
    </div>
  );
}