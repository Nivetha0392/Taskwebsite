import React, { useState } from "react";
import Navbar from "./Navbar";

export const TextDel = () => {
  const [name, setName] = useState("");
  const [user, setUser] = useState([]);

  const update = () => {
    if (name.trim() !== "") {
      setUser([...user, name]);
      setName("");
    }
  };

  const del = (c) => {
    setUser(user.filter((cur) => cur !== c));
  };

  return (
    <>
      <Navbar />
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "flex-start",
          minHeight: "80vh",
          backgroundColor: "#f0f4f8",
          fontFamily: "Arial, sans-serif",
          padding: "40px 20px",
        }}
      >
        <div style={{ marginBottom: "20px", width: "100%", maxWidth: "400px" }}>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter text"
            style={{
              padding: "10px",
              width: "70%",
              fontSize: "16px",
              borderRadius: "8px",
              border: "1px solid #ccc",
              marginRight: "10px",
            }}
          />
          <button
            onClick={update}
            style={{
              padding: "10px 15px",
              fontSize: "16px",
              borderRadius: "8px",
              border: "none",
              backgroundColor: "#28a745",
              color: "white",
              cursor: "pointer",
              transition: "all 0.3s",
            }}
            onMouseOver={(e) => (e.target.style.backgroundColor = "#218838")}
            onMouseOut={(e) => (e.target.style.backgroundColor = "#28a745")}
          >
            Add
          </button>
        </div>

        <ul
          style={{
            listStyle: "none",
            padding: 0,
            width: "100%",
            maxWidth: "400px",
          }}
        >
          {user.map((cur, i) => (
            <li
              key={i}
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                backgroundColor: "white",
                padding: "12px 15px",
                marginBottom: "10px",
                borderRadius: "8px",
                boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
                fontSize: "16px",
                color: "#333",
              }}
            >
              {cur}
              <button
                onClick={() => del(cur)}
                style={{
                  padding: "5px 10px",
                  fontSize: "14px",
                  borderRadius: "6px",
                  border: "none",
                  backgroundColor: "#dc3545",
                  color: "white",
                  cursor: "pointer",
                  transition: "all 0.3s",
                }}
                onMouseOver={(e) => (e.target.style.backgroundColor = "#c82333")}
                onMouseOut={(e) => (e.target.style.backgroundColor = "#dc3545")}
              >
                Delete
              </button>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
};
