const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    console.log("Connecting to MongoDB Atlas...");

    await mongoose.connect(process.env.MONGO_URI, {
      serverSelectionTimeoutMS: 15000,
      connectTimeoutMS: 15000
    });

    console.log("MongoDB Connected Successfully!");
  } catch (error) {
    console.log("MongoDB Connection Failed!");
    console.log("Error Name:", error.name);
    console.log("Error Message:", error.message);
    console.log("Error Code:", error.code);
    console.log("Full Error:", error);
    process.exit(1);
  }
};

module.exports = connectDB;