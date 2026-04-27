import bcrypt from "bcrypt";
import { User } from "../models/index.js";

export const createDefaultAdmin = async () => {
  const adminExists = await User.findOne({ where: { role: "ADMIN" } });

  if (!adminExists) {
    const hashedPassword = await bcrypt.hash("Admin@123", 10);

    await User.create({
      name: "System Administrator Default",
      email: "admin@gmail.com",
      address: "Default Admin Address",
      password: hashedPassword,
      role: "ADMIN",
    });

    console.log("Default Admin Created ✅ Email: admin@gmail.com Password: Admin@123");
  }
};