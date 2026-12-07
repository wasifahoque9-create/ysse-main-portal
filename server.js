
import express from "express";
import cors from "cors";
import nodemailer from "nodemailer";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 5000;

app.use(cors({
  origin: "http://localhost:5173"
}));

app.use(express.json());

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS
  }
});

// Hide part of the recipient email in terminal logs
function maskEmail(email) {
  const [name, domain] = email.split("@");

  if (!domain) return "Invalid email";

  return `${name.slice(0, 2)}***@${domain}`;
}

// Check Gmail SMTP connection
transporter.verify()
  .then(() => {
    console.log("Gmail SMTP connection successful.");
  })
  .catch((error) => {
    console.error("Gmail SMTP connection failed:", error.message);
  });

// Health check
app.get("/api/health", (req, res) => {
  res.json({
    success: true,
    message: "YSSE Email Server is running."
  });
});

// Enrollment email
app.post("/api/enroll", async (req, res) => {
  try {
    const {
      fullName,
      email,
      courseTitle,
      institution
    } = req.body;

    console.log("\nNew enrollment request received.");
    console.log("Recipient:", maskEmail(email || ""));

    if (!fullName || !email || !courseTitle || !institution) {
      return res.status(400).json({
        success: false,
        message: "Please provide all required information."
      });
    }

    const info = await transporter.sendMail({
      from: `"YSSE Learning" <${process.env.EMAIL_USER}>`,
      to: email,
      subject: "YSSE Enrollment Confirmation",
      text: `Hello ${fullName},

Your enrollment request has been received successfully!

Enrollment Details:

Name: ${fullName}
Email: ${email}
Course: ${courseTitle}
Institution: ${institution}

Thank you for choosing YSSE.

Best regards,
YSSE Team`
    });

    console.log("SMTP response:", info.response);
    console.log("Message ID:", info.messageId);
    console.log("Accepted:", info.accepted);
    console.log("Rejected:", info.rejected);

    return res.status(200).json({
      success: true,
      message: "Gmail accepted the confirmation email.",
      messageId: info.messageId
    });

  } catch (error) {
    console.error("\nEmail sending failed!");
    console.error("Error code:", error.code);
    console.error("Error message:", error.message);
    console.error("SMTP response:", error.response);

    return res.status(500).json({
      success: false,
      message: "Failed to send confirmation email."
    });
  }
});

app.listen(PORT, () => {
  console.log(`YSSE Email Server running at http://localhost:${PORT}`);
});
