import express from "express";
import {
  createUserByAdmin,
  createStoreByAdmin,
  getAdminDashboardStats,
  getAllUsers,
  getAllStores,
} from "../controllers/admin.controller.js";

import { verifyJWT } from "../middlewares/auth.middlewares.js";
import { authorizeRoles } from "../middlewares/role.middleware.js";

const router = express.Router();

// Dashboard
router.get("/dashboard", verifyJWT, authorizeRoles("ADMIN"), getAdminDashboardStats);

// Create user
router.post("/create-user", verifyJWT, authorizeRoles("ADMIN"), createUserByAdmin);

// Create store
router.post("/create-store", verifyJWT, authorizeRoles("ADMIN"), createStoreByAdmin);

// Get users list
router.get("/users", verifyJWT, authorizeRoles("ADMIN"), getAllUsers);

// Get stores list
router.get("/stores", verifyJWT, authorizeRoles("ADMIN"), getAllStores);

export default router;