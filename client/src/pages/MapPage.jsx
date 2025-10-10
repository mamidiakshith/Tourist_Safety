import React, { useEffect, useRef, useState } from "react";

export default function MapPage() {
  const mapRef = useRef(null);
  const [mapInstance, setMapInstance] = useState(null);

  useEffect(() => {
    // Load Google Maps script
    const script = document.createElement("script");
    script.src = `https://maps.googleapis.com/maps/api/js?key=AIzaSyCLH08LrtWHhV8o2-0sB7KgzU1ZEmv-CaQ`;
    script.async = true;
    script.onload = () => {
      if (window.google) {
        const map = new window.google.maps.Map(mapRef.current, {
          center: { lat: 28.6139, lng: 77.2090 }, // Delhi as default
          zoom: 12,
        });
        setMapInstance(map);
      }
    };
    document.body.appendChild(script);

    // Cleanup
    return () => {
      document.body.removeChild(script);
    };
  }, []);

  const handleLocateMe = () => {
    if (!navigator.geolocation) {
      alert("Geolocation is not supported by your browser.");
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        if (mapInstance) {
          mapInstance.setCenter({ lat: latitude, lng: longitude });
          mapInstance.setZoom(17);
          new window.google.maps.Marker({
            position: { lat: latitude, lng: longitude },
            map: mapInstance,
            title: "You are here",
          });
        }
      },
      (error) => {
        if (error.code === error.PERMISSION_DENIED) {
          alert("Please allow location access to use this feature.");
        } else {
          alert("Unable to retrieve your location.");
        }
      },
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 0 }
    );
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "#f3f4f6",
        position: "relative",
      }}
    >
      <div
        ref={mapRef}
        style={{
          width: "80vw",
          height: "80vh",
          borderRadius: "16px",
          boxShadow: "0 4px 24px rgba(0,0,0,0.10)",
          background: "#fff",
        }}
      />
      <button
        onClick={handleLocateMe}
        style={{
          position: "absolute",
          top: "30px",
          right: "60px",
          zIndex: 10,
          padding: "12px 20px",
          borderRadius: "8px",
          background: "linear-gradient(90deg, #2563eb 0%, #38bdf8 100%)",
          color: "#fff",
          fontWeight: 700,
          fontSize: "1rem",
          border: "none",
          cursor: "pointer",
          boxShadow: "0 2px 8px rgba(37,99,235,0.08)",
        }}
      >
        Locate Me
      </button>
    </div>
  );
}