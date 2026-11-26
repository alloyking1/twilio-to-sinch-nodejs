
require("dotenv").config();
const sendSMS = require("./services/sms");

const express = require("express");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

app.post("/appointments", async (req, res) => {
    const { name, phone, date, time } = req.body;
  
    if (!name || !phone || !date || !time) {
      return res.status(400).json({
        message: "Please provide all appointment details."
      });
    }
  
    const message = `Hi ${name}, your appointment is confirmed for ${date} at ${time}. We look forward to seeing you!`;
  
    try {
      const response = await sendSMS(phone, message);
  
      console.log("SMS sent:", response.sid);
  
      return res.status(200).json({
        message: "Appointment confirmed! An SMS notification has been sent."
      });
    } catch (error) {
      console.error("SMS error:", error.message);
  
      return res.status(500).json({
        message: "Appointment received, but we couldn't send the confirmation SMS."
      });
    }
  });

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
