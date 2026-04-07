require("dotenv").config();
const mongoose = require("mongoose");
const User = require("./models/User");
const connectDB = require("./config/db");

const seedAdmin = async () => {
  try {
    await connectDB();
    
    // Check if admin already exists
    const existingAdmin = await User.findOne({ email: "admin@example.com" });
    if (existingAdmin) {
      console.log("Admin user already exists");
      process.exit(0);
    }
    
    // Create admin user
    const admin = await User.create({
      name: "Admin",
      email: "admin@example.com",
      password: "admin123",
      role: "admin",
      isActive: true
    });
    
    console.log("Admin user created successfully:");
    console.log(`  Email: ${admin.email}`);
    console.log(`  Role: ${admin.role}`);
    console.log("\nYou can now login with:");
    console.log("  Email: admin@example.com");
    console.log("  Password: admin123");
    
    process.exit(0);
  } catch (error) {
    console.error("Error creating admin:", error.message);
    process.exit(1);
  }
};

seedAdmin();
