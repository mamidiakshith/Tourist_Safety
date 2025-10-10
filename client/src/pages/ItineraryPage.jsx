import React, { useState } from "react";

export default function ItineraryPage() {
  const [destinations, setDestinations] = useState([]);
  const [newDestination, setNewDestination] = useState("");
  const [editIndex, setEditIndex] = useState(null);
  const [editValue, setEditValue] = useState("");

  // Add destination
  const handleAdd = () => {
    if (newDestination.trim() === "") return;
    setDestinations([...destinations, newDestination.trim()]);
    setNewDestination("");
  };

  // Save edited destination
  const handleSaveEdit = (index) => {
    const updated = [...destinations];
    updated[index] = editValue.trim();
    setDestinations(updated);
    setEditIndex(null);
    setEditValue("");
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        padding: "20px",
        backgroundColor: "#f9fafb",
        fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
      }}
    >
      <h1 style={{ fontSize: "2rem", fontWeight: "bold", color: "#111827" }}>
        📍 Itinerary Planner
      </h1>

      {/* Input for adding new destination */}
      <div style={{ marginTop: "20px" }}>
        <input
          type="text"
          placeholder="Enter next destination"
          value={newDestination}
          onChange={(e) => setNewDestination(e.target.value)}
          style={{
            padding: "10px",
            width: "300px",
            borderRadius: "8px",
            border: "1px solid #ccc",
            marginRight: "10px",
          }}
        />
        <button
          onClick={handleAdd}
          style={{
            padding: "10px 15px",
            backgroundColor: "#2563eb",
            color: "white",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer",
          }}
        >
           Add Destination
        </button>
      </div>

      {/* Flow chart style itinerary */}
      <div style={{ marginTop: "30px" }}>
        {destinations.length === 0 ? (
          <p style={{ color: "#6b7280" }}>No destinations added yet.</p>
        ) : (
          <div style={{ display: "flex", alignItems: "center", flexWrap: "wrap" }}>
            {destinations.map((dest, index) => (
              <div key={index} style={{ display: "flex", alignItems: "center" }}>
                <div
                  style={{
                    padding: "12px 20px",
                    backgroundColor: "#e5e7eb",
                    borderRadius: "12px",
                    margin: "5px",
                    minWidth: "150px",
                    textAlign: "center",
                  }}
                >
                  {editIndex === index ? (
                    <>
                      <input
                        type="text"
                        value={editValue}
                        onChange={(e) => setEditValue(e.target.value)}
                        style={{
                          padding: "8px",
                          width: "100%",
                          borderRadius: "6px",
                          border: "1px solid #ccc",
                        }}
                      />
                      <button
                        onClick={() => handleSaveEdit(index)}
                        style={{
                          marginTop: "5px",
                          padding: "6px 10px",
                          backgroundColor: "#16a34a",
                          color: "white",
                          border: "none",
                          borderRadius: "6px",
                          cursor: "pointer",
                        }}
                      >
                        💾 Save
                      </button>
                    </>
                  ) : (
                    <>
                      <span>{dest}</span>
                      <button
                        onClick={() => {
                          setEditIndex(index);
                          setEditValue(dest);
                        }}
                        style={{
                          marginLeft: "8px",
                          padding: "4px 8px",
                          backgroundColor: "#f59e0b",
                          color: "white",
                          border: "none",
                          borderRadius: "6px",
                          cursor: "pointer",
                          fontSize: "0.8rem",
                        }}
                      >
                        Edit
                      </button>
                    </>
                  )}
                </div>

                {/* Arrow between destinations */}
                {index < destinations.length - 1 && (
                  <span style={{ fontSize: "1.5rem", margin: "0 10px" }}>➡</span>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}