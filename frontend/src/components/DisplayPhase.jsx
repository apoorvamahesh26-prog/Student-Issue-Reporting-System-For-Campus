import React, { useEffect, useState } from "react";
import API from "../api";
import "../styles/display.css";

export default function DisplayPhase() {
    const [list, setList] = useState([]);

    useEffect(() => {
        fetch(API)
            .then((res) => res.json())
            .then((data) => setList(data));
    }, []);

    return (
        <div className="full-page">
            <h3>All Students Complaints</h3>

            {list.length === 0 && <div>No complaints yet</div>}

            {list.map((c) => (
                <div key={c._id} className="card">

                    <b>{c.studentName}</b>
                    <p><b>Complaint:</b> {c.type} ({c.priority})</p>
                    <p>{c.description}</p>

                    <p><b>Status:</b> {c.status}</p>

                    {/* SHOW SOLUTION IF ADMIN SOLVED */}
                    {c.status === "Solved" && (
                        <p>
                            <b>Admin Solution:</b> {c.solution}
                        </p>
                    )}

                    {/* SHOW FEEDBACK GIVEN BY STUDENT */}
                    {c.feedbackGiven && (
                        <div className="feedback-box">
                            <p><b>Student Feedback:</b> {c.feedbackStatus}</p>

                            {c.feedbackText && (
                                <p><b>Explanation:</b> {c.feedbackText}</p>
                            )}
                        </div>
                    )}
                </div>
            ))}
        </div>
    );
}