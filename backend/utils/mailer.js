const nodemailer = require("nodemailer");
require("dotenv").config();

const transporter = nodemailer.createTransport({
    host: process.env.EMAIL_HOST || "smtp.gmail.com",
    port: process.env.EMAIL_PORT ? Number(process.env.EMAIL_PORT) : 587,
    secure: false,
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
    }
});

async function sendSolutionEmail(to, complaintId, studentName, solutionText) {
    if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
        console.log("Mailer not configured — skipping email");
        return;
    }
    const subject =` Complaint #${ complaintId } — Solved`;
    const text = `Hello ${ studentName }, \n\nYour complaint (#${ complaintId }) has been marked as solved.\n\nSolution: \n${ solutionText } \n\nPlease visit ${ process.env.FRONTEND_URL } to view and give feedback.\n\nThanks.`;
    return transporter.sendMail({
        from: `${ process.env.FROM_NAME } < ${ process.env.FROM_EMAIL } >`,
        to,
        subject,
        text
  });
}

module.exports = { sendSolutionEmail };