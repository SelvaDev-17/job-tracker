import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { login } from "../services/auth";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  function handleSubmit(e) {
    e.preventDefault();

    const success = login(email, password);

    if (success) {
      alert("Login Successful!");
      navigate("/");
    } else {
      alert("Invalid login! Try admin@gmail.com / admin123");
    }
  }

  return (
    <div className="page-container">
      <h1>Login</h1>

      <form onSubmit={handleSubmit} style={formStyle}>
        <input
          style={inputStyle}
          type="email"
          placeholder="Enter Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          style={inputStyle}
          type="password"
          placeholder="Enter Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button style={btnStyle}>Login</button>
      </form>

      <p style={{ marginTop: "15px" }}>
        Demo Login: <b>admin@gmail.com</b> / <b>admin123</b>
      </p>
    </div>
  );
}

/* STYLES */
const formStyle = {
  background: "#f2f2f2",
  padding: "20px",
  borderRadius: "10px",
  maxWidth: "400px",
  marginTop: "20px",
};

const inputStyle = {
  width: "100%",
  padding: "10px",
  marginBottom: "10px",
  borderRadius: "5px",
  border: "1px solid gray",
};

const btnStyle = {
  width: "100%",
  padding: "10px",
  background: "#222",
  color: "white",
  border: "none",
  borderRadius: "5px",
  cursor: "pointer",
};
