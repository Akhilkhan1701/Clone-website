require("dotenv").config();
const bcrypt = require("bcryptjs");
const connectDB = require("./config/db");
const User = require("./models/User");

const seedUsers = async () => {
  try {
    await connectDB();

    const users = [
      {
        email: "training@jalaacademy.com",
        password: "jobprogram",
        role: "user"
      },
      {
        email: "admin@jalaacademy.com",
        password: "admin123",
        role: "admin"
      }
    ];

    for (const user of users) {
      const existing = await User.findOne({ email: user.email });
      if (existing) {
        console.log(`User already exists: ${user.email}`);
        continue;
      }

      const hashedPassword = await bcrypt.hash(user.password, 10);
      await User.create({
        email: user.email,
        password: hashedPassword,
        role: user.role
      });
      console.log(`Created user: ${user.email}`);
    }

    console.log("Seed complete");
    process.exit(0);
  } catch (error) {
    console.error("Seed failed:", error.message);
    process.exit(1);
  }
};

seedUsers();
