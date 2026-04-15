import React from "react";
import { useNavigate } from "react-router-dom";
import "../styles/phaseSelector.css";

export default function PhaseSelector() {
    const navigate = useNavigate();

    return (
        <div className="phase-page">
            <h2 className="phase-title">Select Phase</h2>

            <div className="phase-buttons">
                <button className="phase-btn" onClick={() => navigate("/student")}>
                    Student Phase
                </button>

                <button className="phase-btn" onClick={() => navigate("/display")}>
                    Display Phase
                </button>

                <button className="phase-btn" onClick={() => navigate("/admin")}>
                    Admin Phase
                </button>
            </div>
        </div>
    );
}