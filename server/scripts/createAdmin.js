const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
require("dotenv").config();

const Admin = require("../models/Admin");

const createAdmin = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    const existingAdmin = await Admin.findOne({
      email: "admin@womenportal.com"
    });

    if (existingAdmin) {
      console.log("Admin account already exists!");
      process.exit(0);
    }

    const hashedPassword = await bcrypt.hash(
      "WomenPortal@123",
      10
    );

    await Admin.create({
      name: "Portal Admin",
      email: "admin@womenportal.com",
      password: hashedPassword,
      role: "admin"
    });

    console.log("Admin account created successfully!");
    process.exit(0);

  } catch (error) {
    console.error("Error:", error.message);
    process.exit(1);
  }
};

createAdmin();