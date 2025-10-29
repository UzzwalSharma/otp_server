import express from "express";
import twilio from "twilio";
import dotenv from "dotenv";

import cors from "cors";
import bodyParser from "body-parser";
import User from "../Database/Schema.js";

const router = express.Router();
dotenv.config();
const client = twilio(process.env.TWILIO_SID, process.env.TWILIO_AUTH);

console.log("twilio sid:", process.env.TWILIO_SID);
console.log("twilio auth:", process.env.TWILIO_AUTH);
console.log("service sid:", process.env.SERVICE_SID);

// 📩 Send OTP
router.post("/send-otp", async (req, res) => {
  const { phone } = req.body;
console.log(phone);
const mobile=phone;
  if (!mobile || mobile.length !== 10) {
    return res.status(400).json({ error: "Invalid mobile number" });
  }

  try {
    const formattedmobile = `+91${mobile}`;

    const verification = await client.verify.v2
      .services(process.env.SERVICE_SID)
      .verifications.create({ to: formattedmobile, channel: "sms" });

    console.log("📤 OTP sent to", formattedmobile);

    res.json({ success: true, message: "OTP sent successfully" });
  } catch (error) {
    console.error("Twilio Error:", error);
    res.status(500).json({ error: "Failed to send OTP" });
  }
});

// ✅ Verify OTP
router.post("/verify-otp", async (req, res) => {
  const { phone, otp } = req.body;
const mobile=phone;
  if (!mobile || !otp) {
    return res.status(400).json({ error: "Missing fields" });
  }

  try {
    const formattedmobile = `+91${mobile}`;

    const verificationCheck = await client.verify.v2
      .services(process.env.SERVICE_SID)
      .verificationChecks.create({ to: formattedmobile, code: otp });

    //approval check

    if (verificationCheck.status === "approved") {
      let user = await User.findOne({ mobile });
      const token = "mock_auth_token_" + mobile;

      if (user) {
        return res.json({ success: true, token, newUser: false });
      } else {
        return res.json({ success: true, token, newUser: true });
      }
    } else {
      return res.status(400).json({ error: "Invalid or expired OTP" });
    }
  } catch (error) {
    console.error("Verification Error:", error);
    res.status(500).json({ error: "OTP verification failed" });
  }
});

export default router;
