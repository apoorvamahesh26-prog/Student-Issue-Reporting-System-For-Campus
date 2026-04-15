import React, { useEffect, useState } from "react";
import API from "../api";
import "../styles/phaseSelector.css";

export default function AdminPhase() {
    const [list, setList] = useState([]);
    const [loading, setLoading] = useState(true);

    async function load() {
        setLoading(true);
        try {
            const res = await fetch(API);
            const data = await res.json();
            setList(data);
        } catch (e) {
            alert("Load failed: " + e.message);
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        load();
    }, []);

    async function solve(id) {
        const sol = prompt("Enter solution");
        if (!sol) return;

        try {
            const res = await fetch(`${API}/${id}/solve`, {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ solution: sol })
            });

            if (!res.ok) throw new Error("Error");

            alert("Marked solved");
            load();
        } catch (e) {
            alert("Failed: " + e.message);
        }
    }

    async function remove(id) {
        if (!window.confirm("Delete complaint?")) return;

        try {
            await fetch(`${API}/${id}`, { method: "DELETE" });
            load();
        } catch (e) {
            alert("Delete failed");
        }
    }

    if (loading) return <div className="full-page">Loading...</div>;

    return (
        <div className="full-page">
            <h3>Admin — All Complaints</h3>

            {list.length === 0 && <div>No complaints available</div>}

            {list.map((c) => (
                <div key={c._id} className="card">
                    <div>
                        <strong>{c.studentName}</strong> ({c.studentEmail})
                        <br />
                        <b>Type:</b> {c.type} — <b>Priority:</b> {c.priority}
                    </div>

                    <p>{c.description}</p>

                    <p>
                        <strong>Status:</strong> {c.status}
                    </p>

                    {c.status === "Open" && (
                        <button onClick={() => solve(c._id)}>Mark Solved</button>
                    )}

                    <button
                        style={{ background: "red", marginLeft: 10 }}
                        onClick={() => remove(c._id)}
                    >
                        Delete
                    </button>

                    {c.status === "Solved" && (
                        <p>
                            <strong>Solution:</strong> {c.solution}
                        </p>
                    )}
                </div>
            ))}
        </div>
    );
}