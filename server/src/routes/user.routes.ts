import { Router }  from "express";
import { register, login, logout, getMe } from "../controllers/user.controller";
import { authMiddleware } from "../middleware/auth.middleware";
import { upload } from "../middleware/upload";

const router = Router();

router.post("/register", upload.single("avatar"), register);
router.post("/login", login);
router.delete("/logout", authMiddleware, logout);
router.get("/me", authMiddleware, getMe);

export default router;