import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useUser } from "../context/UserContext";
import { maskMobile, maskAadhar } from "../utils/mask";

export default function ProfilePage() {
  const { user } = useUser();
  const navigate = useNavigate();

  // ✅ Redirect to login if no user
  useEffect(() => {
    if (!user) {
      navigate("/login");
    }
  }, [user, navigate]);

  if (!user) {
    return null; // Prevent rendering until redirect
  }

  // Emergency contacts list (system + family)
  const emergencyContacts = [
    { name: "Police", number: "100" },
    { name: "Ambulance", number: "108" },
    { name: "Father", number: user?.fatherMobile || "Not Provided" },
    { name: "Mother", number: user?.motherMobile || "Not Provided" },
  ];

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "linear-gradient(135deg, #fbc2eb 0%, #93c5fd 100%)",
      }}
    >
      <div
        style={{
          background: "#fff",
          padding: "38px 32px",
          borderRadius: "18px",
          boxShadow: "0 8px 32px rgba(0,0,0,0.12)",
          width: "400px",
          fontFamily: "Segoe UI, sans-serif",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
        }}
      >
        {/* Avatar */}
        <div
          style={{
            width: "90px",
            height: "90px",
            borderRadius: "50%",
            background: "linear-gradient(135deg, #38bdf8 0%, #2563eb 100%)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            marginBottom: "18px",
            boxShadow: "0 2px 8px rgba(37,99,235,0.10)",
          }}
        >
          <span style={{ fontSize: "2.8rem", color: "#fff" }}>👤</span>
        </div>

        {/* Heading */}
        <h2
          style={{
            textAlign: "center",
            marginBottom: "18px",
            color: "#2563eb",
            fontWeight: 700,
            fontSize: "2rem",
            letterSpacing: "1px",
          }}
        >
          Profile
        </h2>

        {/* User Details */}
        <div style={{ width: "100%", marginBottom: "10px" }}>
          <label style={{ color: "#64748b", fontWeight: 600 }}>Name</label>
          <div
            style={{
              background: "#f1f5f9",
              padding: "10px",
              borderRadius: "8px",
              marginTop: "4px",
              fontSize: "1.08rem",
              color: "#111827",
              fontWeight: 500,
            }}
          >
            {user.name || user.username || "Not Provided"}
          </div>
        </div>

        <div style={{ width: "100%", marginBottom: "10px" }}>
          <label style={{ color: "#64748b", fontWeight: 600 }}>Age</label>
          <div
            style={{
              background: "#f1f5f9",
              padding: "10px",
              borderRadius: "8px",
              marginTop: "4px",
              fontSize: "1.08rem",
              color: "#111827",
              fontWeight: 500,
            }}
          >
            {user.age || "Not Provided"}
          </div>
        </div>

        <div style={{ width: "100%", marginBottom: "10px" }}>
          <label style={{ color: "#64748b", fontWeight: 600 }}>Mobile</label>
          <div
            style={{
              background: "#f1f5f9",
              padding: "10px",
              borderRadius: "8px",
              marginTop: "4px",
              fontSize: "1.08rem",
              color: "#111827",
              fontWeight: 500,
              letterSpacing: "1px",
            }}
          >
            {user.mobile ? maskMobile(user.mobile) : "Not Provided"}
          </div>
        </div>

        <div style={{ width: "100%", marginBottom: "10px" }}>
          <label style={{ color: "#64748b", fontWeight: 600 }}>Aadhaar</label>
          <div
            style={{
              background: "#f1f5f9",
              padding: "10px",
              borderRadius: "8px",
              marginTop: "4px",
              fontSize: "1.08rem",
              color: "#111827",
              fontWeight: 500,
              letterSpacing: "1px",
            }}
          >
            {user.aadhar ? maskAadhar(user.aadhar) : "Not Provided"}
          </div>
        </div>

        {user.gender && (
          <div style={{ width: "100%", marginBottom: "10px" }}>
            <label style={{ color: "#64748b", fontWeight: 600 }}>Gender</label>
            <div
              style={{
                background: "#f1f5f9",
                padding: "10px",
                borderRadius: "8px",
                marginTop: "4px",
                fontSize: "1.08rem",
                color: "#111827",
                fontWeight: 500,
              }}
            >
              {user.gender}
            </div>
          </div>
        )}

        {/* Emergency Contacts */}
        <h3
          style={{
            marginTop: "20px",
            marginBottom: "12px",
            color: "#dc2626",
            fontWeight: 700,
            fontSize: "1.2rem",
            alignSelf: "flex-start",
          }}
        >
          🚨 Emergency Contacts
        </h3>

        <div style={{ width: "100%" }}>
          {emergencyContacts.map((contact, idx) => (
            <div
              key={idx}
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                background: "#fef2f2",
                padding: "10px",
                borderRadius: "8px",
                marginBottom: "8px",
                border: "1px solid #fecaca",
              }}
            >
              <span style={{ fontWeight: 600, color: "#b91c1c" }}>
                {contact.name}
              </span>
              <span style={{ fontFamily: "monospace", color: "#991b1b" }}>
                {contact.number}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}