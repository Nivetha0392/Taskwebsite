import React, { useState } from "react";
import Navbar from "./Navbar";

const Counter = () => {
  const [count, setCount] = useState(0);

  return (
    <>
      <Navbar />
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          minHeight: "80vh",
          fontFamily: "Arial, sans-serif",
          backgroundColor: "#f8f9fa",
        }}
      >
        <p
          style={{
            fontSize: "24px",
            fontWeight: "bold",
            color: "#333",
            marginBottom: "20px",
          }}
        >
          Count: {count}
        </p>
        <button
          onClick={() => setCount(count + 1)}
          style={{
            padding: "10px 20px",
            fontSize: "16px",
            borderRadius: "8px",
            border: "none",
            backgroundColor: "#007bff",
            color: "white",
            cursor: "pointer",
            transition: "background-color 0.3s",
          }}
          onMouseOver={(e) => (e.target.style.backgroundColor = "#023a75ff")}
          onMouseOut={(e) => (e.target.style.backgroundColor = "#007bff")}
        >
          Increase
        </button>
      </div>
    </>
  );
};

export default Counter;
