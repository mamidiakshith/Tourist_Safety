import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useUser } from "../context/UserContext"; // ✅ import user context

export default function LoginPage() {
  const [form, setForm] = useState({ username: "", password: "" });
  const navigate = useNavigate();
  const { setUser } = useUser(); // ✅ get setUser from context

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // ✅ For now, just use dummy data (replace with API auth later)
    const dummyUser = {
      username: form.username,
      name: "John Doe",
      age: 30,
      mobile: "9876543210",
      aadhar: "123412341234",
      gender: "Male",
      fatherMobile: "9876501234",
      motherMobile: "9876512345",
    };

    setUser(dummyUser); // ✅ store in context (and localStorage via UserContext)
    navigate("/home");  // ✅ redirect to dashboard/home
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "linear-gradient(135deg, #93c5fd 0%, #fbc2eb 100%)",
      }}
    >
      <form
        onSubmit={handleSubmit}
        style={{
          background: "#fff",
          padding: "36px 32px",
          borderRadius: "16px",
          boxShadow: "0 6px 24px rgba(0,0,0,0.10)",
          minWidth: "340px",
          display: "flex",
          flexDirection: "column",
          gap: "18px",
        }}
      >
        <h2
          style={{
            textAlign: "center",
            marginBottom: "10px",
            color: "#2563eb",
            fontWeight: 700,
            fontSize: "2rem",
            letterSpacing: "1px",
          }}
        >
          Login
        </h2>

        <input
          type="text"
          name="username"
          placeholder="Username"
          value={form.username}
          onChange={handleChange}
          required
          style={{
            padding: "12px",
            borderRadius: "8px",
            border: "1px solid #dbeafe",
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
            border: "1px solid #dbeafe",
            fontSize: "1rem",
            outline: "none",
          }}
        />

        <button
          type="submit"
          style={{
            padding: "12px",
            borderRadius: "8px",
            background: "linear-gradient(90deg, #2563eb 0%, #38bdf8 100%)",
            color: "#fff",
            fontWeight: 700,
            fontSize: "1.1rem",
            border: "none",
            cursor: "pointer",
            marginTop: "8px",
            boxShadow: "0 2px 8px rgba(37,99,235,0.08)",
            transition: "background 0.2s",
          }}
        >
          Login
        </button>

        {/* User registration option */}
        <div style={{ textAlign: "center", marginTop: "10px", fontSize: "1rem" }}>
          <span>New user? </span>
          <button
            type="button"
            onClick={() => navigate("/register")}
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
            Register
          </button>
        </div>

        {/* Police login option */}
        <div style={{ textAlign: "center", marginTop: "14px" }}>
          <button
            type="button"
            onClick={() => navigate("/policelogin")}
            style={{
              background: "none",
              border: "none",
              color: "#dc2626",
              textDecoration: "underline",
              cursor: "pointer",
              fontWeight: 600,
              fontSize: "1rem",
              padding: 0,
            }}
          >
            Police Login
          </button>
        </div>
      </form>
    </div>
  );
}