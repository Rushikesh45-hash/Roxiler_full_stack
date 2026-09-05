import bcrypt from "bcrypt";
import { User, Store, Rating } from "../models/index.js";
import { Op, fn, col } from "sequelize";
import { sequelize } from "../config/db.js";

export const createUserByAdmin = async (req, res) => {
  try {
    const { name, email, address, password, role } = req.body;

    if (!name || !email || !address || !password || !role) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const existingUser = await User.findOne({ where: { email } });
    if (existingUser) {
      return res.status(400).json({ message: "User already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await User.create({
      name,
      email,
      address,
      password: hashedPassword,
      role,
    });

    return res.status(201).json({
      message: "User created successfully",
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        address: user.address,
        role: user.role,
      },
    });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

// ADMIN: Create Store
export const createStoreByAdmin = async (req, res) => {
  try {
    const { name, email, address, ownerId } = req.body;

    if (!name || !email || !address || !ownerId) {
      return res.status(400).json({ message: "All fields are required, this is emportant" });
    }

    const owner = await User.findByPk(ownerId);

    if (!owner) {
      return res.status(404).json({ message: "Owner not found" });
    }

    if (owner.role !== "OWNER") {
      return res.status(400).json({ message: "User is not a STORE OWNER" });
    }

    const storeExists = await Store.findOne({ where: { email } });
    if (storeExists) {
      return res.status(400).json({ message: "Store already exists" });
    }

    const store = await Store.create({
      name,
      email,
      address,
      ownerId,
    });

    return res.status(201).json({
      message: "Store created successfully",
      store,
    });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

// ADMIN: Dashboard Stats
export const getAdminDashboardStats = async (req, res) => {
  try {
    const totalUsers = await User.count();
    const totalStores = await Store.count();
    const totalRatings = await Rating.count();

    return res.status(200).json({
      totalUsers,
      totalStores,
      totalRatings,
    });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

export const getAllUsers = async (req, res) => {
  try {
    const { search = "", role, sortBy = "name", order = "ASC" } = req.query;

    const whereClause = {};

    if (role) {
      whereClause.role = role;
    }

    if (search) {
      whereClause[Op.or] = [
        { name: { [Op.like]: `%${search}%` } },
        { email: { [Op.like]: `%${search}%` } },
        { address: { [Op.like]: `%${search}%` } },
      ];
    }

    const users = await User.findAll({
      where: whereClause,
      attributes: { exclude: ["password", "refreshToken"] },
      order: [[sortBy, order]],
    });

    return res.status(200).json(users);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

// ADMIN: Get All Stores (with avg rating)
export const getAllStores = async (req, res) => {
  try {
    const { search = "", sortBy = "name", order = "ASC" } = req.query;

    const stores = await Store.findAll({
      where: {
        name: { [sequelize.Op.like]: `%${search}%` },
      },
      include: [
        {
          model: Rating,
          attributes: [],
        },
      ],
      attributes: {
        include: [[fn("AVG", col("Ratings.rating")), "averageRating"]],
      },
      group: ["Store.id"],
      order: [[sortBy, order]],
    });

    return res.status(200).json(stores);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};