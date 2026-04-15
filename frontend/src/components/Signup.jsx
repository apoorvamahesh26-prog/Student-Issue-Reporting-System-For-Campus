import React, { useState } from "react";
import "../styles/auth.css";

export default function Signup({ onSignup }) {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");

    function handle() {
        if (!name || !email) return alert("Please fill name and email");
        onSignup({ name, email });
    }

    return (
        <div className="auth-container">
            <div className="auth-card">
                <h3>Sign Up</h3>

                <input
                    placeholder="Name"
                    value={name}
                    onChange={e => setName(e.target.value)}
                />

                <input
                    placeholder="Email"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                />

                <button onClick={handle}>Sign Up</button>
            </div>
        </div>
        

    );
    
}