import React from "react";
import { useNavigate } from "react-router-dom";
import "../styles/common.css";

export default function Home() {
    const navigate = useNavigate();

    return (
        <div className="home-container">
            <h1>Welcome to Student Issue Reporting System</h1>
            <p>Your campus issue management platform</p>
            <img src="https://img.jagranjosh.com/images/2022/June/962022/header.png"></img>

            <div className="button-box">
                <button className="btn" onClick={() => navigate("/signup")}>
                    Go to Signup
                </button>

                <button className="btn" onClick={() => navigate("/login")}>
                    Go to Login
                </button>
            </div>
        </div>
    );
}