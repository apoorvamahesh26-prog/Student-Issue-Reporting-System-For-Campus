const mongoose = require("mongoose");

const ComplaintSchema = new mongoose.Schema({
    studentName: { type: String, required: true },
    studentEmail: { type: String, required: true },
    type: { type: String, required: true },
    priority: { type: String, enum: ["Low", "Medium", "High"], default: "Low" },
    description: { type: String, required: true },
    status: { type: String, enum: ["Open", "Solved"], default: "Open" },
    solution: { type: String, default: "" },
    feedbackText: { type: String, default: "" },
    createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Complaint", ComplaintSchema);