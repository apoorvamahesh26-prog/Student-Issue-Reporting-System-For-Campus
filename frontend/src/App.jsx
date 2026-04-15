import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route, useNavigate } from "react-router-dom";

import Home from "./components/Home";
import Signup from "./components/Signup";
import Login from "./components/Login";
import PhaseSelector from "./components/PhaseSelector";
import StudentPhase from "./components/StudentPhase";
import DisplayPhase from "./components/DisplayPhase";
import AdminPhase from "./components/AdminPhase";

function AppWrapper() {
  const [user, setUser] = useState(() => {
    const s = localStorage.getItem("sisUser");
    return s ? JSON.parse(s) : null;
  });

  const [phase, setPhase] = useState(null);
  const navigate = useNavigate();

  // SIGNUP
  function handleSignup(u) {
    setUser(u);
    localStorage.setItem("sisUser", JSON.stringify(u));
    navigate("/login");
  }

  // LOGIN
  function handleLogin(u) {
    setUser(u);
    localStorage.setItem("sisUser", JSON.stringify(u));
    navigate("/phase");
  }

  function logout() {
    localStorage.removeItem("sisUser");
    setUser(null);
    setPhase(null);
    navigate("/");
  }

  return (
    <div className="wrap">
      <Routes>

        {/* NEW HOME PAGE */}
        <Route path="/" element={<Home />} />

        {/* SIGNUP PAGE */}
        <Route path="/signup" element={<Signup onSignup={handleSignup} />} />

        {/* LOGIN PAGE */}
        <Route path="/login" element={<Login onLogin={handleLogin} />} />

        {/* PHASE SELECTOR */}
        <Route
          path="/phase"
          element={
            user ? (
              <PhaseSelector setPhase={setPhase} user={user} />
            ) : (
              <div>Please login first</div>
            )
          }
        />

        {/* STUDENT PHASE */}
        <Route
          path="/student"
          element={
            user ? (
              <>
                <header>
                  <h2>Welcome {user.name}</h2>
                  <button onClick={logout}>Logout</button>
                </header>
                <StudentPhase user={user} />
              </>
            ) : (
              <div>Please login first</div>
            )
          }
        />

        {/* DISPLAY PHASE */}
        <Route
          path="/display"
          element={
            user ? (
              <>
                <header>
                  <h2>Welcome {user.name}</h2>
                  <button onClick={logout}>Logout</button>
                </header>
                <DisplayPhase user={user} />
              </>
            ) : (
              <div>Please login first</div>
            )
          }
        />

        {/* ADMIN PHASE */}
        <Route
          path="/admin"
          element={
            user ? (
              <>
                <header>
                  <h2>Welcome {user.name}</h2>
                  <button onClick={logout}>Logout</button>
                </header>
                <AdminPhase />
              </>
            ) : (
              <div>Please login first</div>
            )
          }
        />

      </Routes>
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <AppWrapper />
    </Router>
  );
}