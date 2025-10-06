import { useState } from "react";
import React from "react";
import Navbar from "./Navbar";

function ToggleText() {
  const [showText, setShowText] = useState(true);

  return (
    <>
      <Navbar />
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          minHeight: "80vh",
          backgroundColor: "#f8f9fa",
          fontFamily: "Arial, sans-serif",
          textAlign: "center",
          padding: "20px",
        }}
      >
        <button
          onClick={() => setShowText(!showText)}
          style={{
            padding: "10px 20px",
            fontSize: "16px",
            borderRadius: "8px",
            border: "none",
            backgroundColor: "#17a2b8",
            color: "white",
            cursor: "pointer",
            marginBottom: "20px",
            transition: "background-color 0.3s",
          }}
          onMouseOver={(e) =>
            (e.target.style.backgroundColor = "#138496")
          }
          onMouseOut={(e) =>
            (e.target.style.backgroundColor = "#17a2b8")
          }
        >
          Toggle Text
        </button>

        <p
          style={{
            fontSize: "20px",
            fontWeight: "500",
            color: "#333",
            backgroundColor: "white",
            padding: "15px 20px",
            borderRadius: "8px",
            boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
            minWidth: "200px",
          }}
        >
          {showText ? "Hello world!" : "Hello earth"}
        </p>
      </div>
    </>
  );
}

export default ToggleText;
