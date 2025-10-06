import { useState } from "react";
import Navbar from "./Navbar";

const List = () => {
  const [items, setItems] = useState([]);

  const addItem = () => {
    setItems([
      ...items,
      `You clicked button ${items.length + 1} times`,
    ]);
  };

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
        }}
      >
        <button
          onClick={addItem}
          style={{
            padding: "10px 20px",
            fontSize: "16px",
            borderRadius: "8px",
            border: "none",
            backgroundColor: "#28a745",
            color: "white",
            cursor: "pointer",
            marginBottom: "20px",
            transition: "background-color 0.3s",
          }}
          onMouseOver={(e) =>
            (e.target.style.backgroundColor = "#218838")
          }
          onMouseOut={(e) =>
            (e.target.style.backgroundColor = "#28a745")
          }
        >
          Add
        </button>

        <ul
          style={{
            listStyle: "none",
            padding: 0,
            width: "300px",
            textAlign: "left",
          }}
        >
          {items.map((cur, index) => (
            <li
              key={index}
              style={{
                backgroundColor: "white",
                padding: "10px",
                marginBottom: "8px",
                borderRadius: "6px",
                boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
                fontSize: "16px",
                color: "#333",
                textAlign:"center"
              }}
            >
              {cur}
            </li>
          ))}
        </ul>
      </div>
    </>
  );
};

export default List;
