const express = require("express");
const app = express();
const cors = require("cors");
const nodemailer = require("nodemailer");
const Reminder = require("./model");
const mongoose = require("mongoose");
const dotenv = require("dotenv");

const port = 8009;

app.use(express.json());
app.use(cors());
dotenv.config();

app.post("/reminder", async (req, res) => {
  const { name, email, phoneNo, message, date } = req.body; // `date` is ISO string (e.g., 2025-08-08T22:30)

  try {
    const reminderDate = new Date(date);
    const now = new Date();
    const delay = reminderDate - now;

    if (delay < 0) {
      return res.status(400).json({ message: "Selected time is in the past" });
    }

    // Save to DB
    const newuser = new Reminder({ name, email, phoneNo, message, date });
    await newuser.save();

    // Setup email
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_MAIL,
        pass: process.env.EMAIL_PASS, // Use ENV vars for production
      },
    });

    // Schedule email
    setTimeout(async () => {
      try {
        await transporter.sendMail({
          from: "enoshbrainard8@gmail.com",
          to: email,
          subject: "Reminder",
          text: `Mr/ms ${name}, this is to remind you of: ${message}`,
        });
        console.log(`Reminder email sent to ${email}`);
      } catch (e) {
        console.error("Email send failed:", e);
      }
    }, delay); // delay in milliseconds

    res.status(200).json({ message: "Reminder scheduled successfully" });
  } catch (e) {
    console.error(e);
    res.status(500).json({ message: "Something went wrong" });
  }
});

// MongoDB connection
mongoose
  .connect(process.env.MONGO_DB_URL)
  .then(() => console.log("MongoDB CONNECTED"))
  .catch((e) => console.error("MongoDB connection error:", e));

app.listen(port, () => {
  console.log(`Server listening on port ${port}`);
});
