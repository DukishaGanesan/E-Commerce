import './App.css';
import React from "react";
import Signup from "./components/Signup";
import Login from "./components/Login";

function App() {
  return (
    <div style={{ padding: "20px" }}>
      <h1>E-Commerce Auth</h1>
      <Signup />
      <Login />
    </div>
  );
}

export default App;

