import express from "express";
import {registerUser,loginUser,refreshAccessToken,logoutUser, updatePassword} from "../controllers/auth.controller.js";
import { verifyJWT } from "../middlewares/auth.middlewares.js";

const router = express.Router();

router.post("/register", registerUser);
router.post("/login", loginUser);
router.post("/refresh-token", refreshAccessToken);
router.post("/logout", verifyJWT, logoutUser);
router.put("/update-password", verifyJWT, updatePassword);

export default router;