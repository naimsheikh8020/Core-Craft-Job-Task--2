import "dotenv/config";
import mongoose from "mongoose";
import { connectDB } from "../config/database.js";
import { User } from "../models/User.js";
import { Outlet } from "../models/Outlet.js";

async function seedOwner() {
  try {
    await connectDB();

    const outlets = [
      {
        name: "Dhanmondi Outlet",
        code: "OUT-001",
        address: "Dhanmondi, Dhaka",
      },
      {
        name: "Uttara Outlet",
        code: "OUT-002",
        address: "Uttara, Dhaka",
      },
      {
        name: "Mirpur Outlet",
        code: "OUT-003",
        address: "Mirpur, Dhaka",
      },
      {
        name: "Main Warehouse",
        code: "WH-001",
        address: "Dhaka, Bangladesh",
      },
    ];

    for (const outlet of outlets) {
      await Outlet.updateOne(
        { code: outlet.code },
        { $setOnInsert: outlet },
        { upsert: true },
      );
    }

    const existingOwner = await User.findOne({
      email: "admin@gmail.com",
    });

    if (!existingOwner) {
      await User.create({
        fullName: "System Administrator",
        email: "admin@gmail.com",
        password: "admin123",
        role: "owner",
        status: "active",
      });

      console.log("Owner account created");
    } else {
      console.log("Owner account already exists");
    }

    console.log("RetailFlow outlets ready");
  } catch (error) {
    console.error(error);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
}

seedOwner();