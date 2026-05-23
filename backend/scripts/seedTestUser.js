import mongoose from "mongoose";
import User from "../models/user.model.js";
import dotenv from "dotenv";

dotenv.config();

async function seedTestUser() {
  try {
    console.log("🔗 Connecting to MongoDB...");
    await mongoose.connect(process.env.MONGO_URI);
    console.log("✅ Connected to MongoDB");

    // Delete existing test user if any
    console.log("🗑️  Removing existing test user...");
    await User.deleteOne({ username: "testuser" });

    // Create new test user
    console.log("📝 Creating test user...");
    const user = await User.create({
      username: "testuser",
      password: "password123",
    });

    console.log("✅ Test user created successfully!");
    console.log(`   Username: ${user.username}`);
    console.log(`   Password: password123`);
    console.log(`   _id: ${user._id}`);

    await mongoose.connection.close();
    console.log("✅ Database connection closed");
    process.exit(0);
  } catch (error) {
    console.error("❌ Error creating test user:", error.message);
    process.exit(1);
  }
}

seedTestUser();
