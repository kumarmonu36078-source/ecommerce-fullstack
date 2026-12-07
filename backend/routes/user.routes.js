import express from "express";
import { signupUser,signinUser,getCurrentUser ,logout,updateUserProfile} from "../controller/user.controller.js";
import { isAuthenticated } from "../middleware/auth.middleware.js";


const router = express.Router();

router.post("/signup", signupUser);
router.post("/signin", signinUser);
router.get("/me", isAuthenticated, getCurrentUser);
router.put("/user/update", isAuthenticated, updateUserProfile);
router.post("/logout", isAuthenticated, logout);

export default router; 