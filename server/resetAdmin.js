const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
require("dotenv").config();

const Admin = require("./models/Admin");

async function resetAdmin() {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    const hashedPassword = await bcrypt.hash("Portal@2026", 10);

    const admin = await Admin.findOneAndUpdate(
      { email: "admin@womenportal.com" },
      { password: hashedPassword },
      { new: true }
    );

    if (!admin) {
      console.log("Admin account not found!");
    } else {
      console.log("Admin password updated successfully!");
      console.log("Email: admin@womenportal.com");
      console.log("Password: Portal@2026");
    }

    await mongoose.disconnect();
  } catch (error) {
    console.log("Error:", error.message);
  }
}

resetAdmin();