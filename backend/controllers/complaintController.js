const Complaint = require("../models/Complaint");
const { sendSolutionEmail } = require("../utils/mailer");

exports.createComplaint = async (req, res) => {
    try {
        const c = await Complaint.create(req.body);
        return res.status(201).json(c);
    } catch (err) {
        return res.status(400).json({ error: err.message });
    }
};

exports.getAllComplaints = async (req, res) => {
    try {
        const list = await Complaint.find().sort({ createdAt: -1 });
        return res.json(list);
    } catch (err) {
        return res.status(500).json({ error: err.message });
    }
};

exports.solveComplaint = async (req, res) => {
    try {
        const { solution } = req.body;
        const c = await Complaint.findById(req.params.id);
        if (!c) return res.status(404).json({ error: "Not found" });
        c.status = "Solved";
        c.solution = solution;
        await c.save();
        // try send email (don't fail API if mail errors)
        try { await sendSolutionEmail(c.studentEmail, c._id, c.studentName, solution); } catch (e) { console.error("Mail error:", e.message); }
        return res.json(c);
    } catch (err) {
        return res.status(400).json({ error: err.message });
    }
};

exports.addFeedback = async (req, res) => {
    try {
        const { feedback } = req.body;
        const c = await Complaint.findById(req.params.id);
        if (!c) return res.status(404).json({ error: "Not found" });
        c.feedback = feedback;
        await c.save();
        return res.json(c);
    } catch (err) {
        return res.status(400).json({ error: err.message });
    }
};

exports.deleteComplaint = async (req, res) => {
    try {
        await Complaint.findByIdAndDelete(req.params.id);
        return res.json({ ok: true });
    } catch (err) {
        return res.status(500).json({ error: err.message });
    }
};