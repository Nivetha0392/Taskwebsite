import React from "react";
import Navbar from "./Navbar";

const Home = () => {
  return (
   <div>
      <Navbar />
      <main
        style={{
          textAlign: "center",
          marginTop: "80px",
          padding: "20px",
        }}
      >
        <h1
          style={{
            fontSize: "28px",
            color: "#333",
            marginBottom: "15px",
          }}
        >
          Welcome to try useState Task page
        </h1>
        <p
          style={{
            fontSize: "18px",
            color: "#555",
          }}
        >
          Explore the examples like Counter, List, Toggletext, and Textinput from
          the navigation above.
        </p>
      </main>
    </div>
  );
};

export default Home;
