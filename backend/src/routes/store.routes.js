import express from "express";
import {
  getAllStoresForUser,
  submitRating,
  updateRating,
} from "../controllers/store.controller.js";

import { verifyJWT } from "../middlewares/auth.middlewares.js";
import { authorizeRoles } from "../middlewares/role.middleware.js";

const router = express.Router();

// User store list
router.get("/", verifyJWT, authorizeRoles("USER"), getAllStoresForUser);

// Submit rating
router.post("/:storeId/rate", verifyJWT, authorizeRoles("USER"), submitRating);

// Update rating
router.put("/:storeId/rate", verifyJWT, authorizeRoles("USER"), updateRating);

export default router;