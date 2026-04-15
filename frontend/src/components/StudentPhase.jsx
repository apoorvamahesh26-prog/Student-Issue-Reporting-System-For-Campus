import React, { useState, useEffect } from "react";
import API from "../api";
import "../styles/display.css";

export default function StudentPhase({ user }) {
    const [type, setType] = useState("Academic");
    const [priority, setPriority] = useState("Low");
    const [description, setDescription] = useState("");
    const [loading, setLoading] = useState(false);
    const [myComplaints, setMyComplaints] = useState([]);

    // Load logged-in student's complaints
    useEffect(() => {
        fetch(API)
            .then((res) => res.json())
            .then((data) => {
                const mine = data.filter(c => c.studentEmail === user.email);
                setMyComplaints(mine);
            });
    }, []);

    // Submit new complaint
    async function submit() {
        if (!description.trim()) return alert("Please write description");
        setLoading(true);

        try {
            const body = {
                studentName: user.name,
                studentEmail: user.email,
                type,
                priority,
                description
            };

            const res = await fetch(`${API}`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(body)
            });

            if (!res.ok) throw new Error("Server error");

            alert("Complaint submitted");
            setDescription("");

        } catch (e) {
            alert("Submit failed: " + e.message);
        } finally {
            setLoading(false);
        }
    }

    // Send feedback
    async function sendFeedback(id, feedbackStatus, feedbackText) {
        try {
            const res = await fetch(`${API}/${id}/feedback`, {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ feedbackStatus, feedbackText })
            });

            if (!res.ok) throw new Error("Feedback failed");

            alert("Thank you for your feedback");
            window.location.reload();

        } catch (e) {
            alert("Error: " + e.message);
        }
    }

    return (
        <div className="full-page">
            <h3>Submit Complaint</h3>

            <div className="card">
                <label>Complaint Type</label>
                <select value={type} onChange={(e) => setType(e.target.value)}>
                    <option>Academic</option>
                    <option>Infrastructure</option>
                    <option>Hostel</option>
                    <option>Transport</option>
                    <option>Other</option>
                </select>

                <label>Priority</label>
                <select value={priority} onChange={(e) => setPriority(e.target.value)}>
                    <option>Low</option>
                    <option>Medium</option>
                    <option>High</option>
                </select>

                <label>Description</label>
                <textarea
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    rows={5}
                />

                <button  onClick={submit} disabled={loading}>
                    {loading ? "Submitting..." : "Submit"}
                </button>
            </div>

            <h3 style={{ marginTop: 40 }}>Your Complaints</h3>


            {myComplaints.map(c => (
                

                <div key={c._id} className="card"> 
                    <b>{c.type}</b> — {c.priority}
                    <p>{c.description}</p>
                    <p><b>Status:</b> {c.status}</p>

                    {/* FEEDBACK BOX — Visible only when solved */}
                    {c.status === "Solved" && !c.feedbackGiven && (
                        <div className="feedback-card">
                            <h4>Give Feedback</h4>

                            <button
                                onClick={() =>
                                    sendFeedback(c._id, "Satisfied", "Issue resolved successfully.")
                                }
                            >
                                ✔ Satisfied
                            </button>

                            <button
                                onClick={() => {
                                    const text = prompt("Please describe what was not solved:");
                                    if (text)
                                        sendFeedback(c._id, "Not Satisfied", text);
                                }}
                                style={{ marginLeft: 10 }}
                            >
                                ✖ Not Satisfied
                            </button>
                        </div>
                    )}

                    {/* Show feedback if already submitted */}
                    {c.feedbackGiven && (
                        <p><b>Your Feedback:</b> {c.feedbackStatus}</p>
                    )}
                </div>
            ))}
        </div>
    );
}