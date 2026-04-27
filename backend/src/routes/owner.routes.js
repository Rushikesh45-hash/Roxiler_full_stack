import express from "express";
import { getOwnerDashboard } from "../controllers/owner.controller.js";

import { verifyJWT } from "../middlewares/auth.middlewares.js";
import { authorizeRoles } from "../middlewares/role.middleware.js";

const router = express.Router();

// Owner dashboard
router.get("/dashboard", verifyJWT, authorizeRoles("OWNER"), getOwnerDashboard);

export default router;