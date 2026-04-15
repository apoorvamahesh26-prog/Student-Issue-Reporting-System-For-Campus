const express = require("express");
const router = express.Router();
const ctrl = require("../controllers/complaintController");

router.post("/", ctrl.createComplaint);
router.get("/", ctrl.getAllComplaints);
router.put("/:id/solve", ctrl.solveComplaint);
router.put("/:id/feedback", ctrl.addFeedback);
router.delete("/:id", ctrl.deleteComplaint);

module.exports = router;