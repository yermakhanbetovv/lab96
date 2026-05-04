import { Router } from "express";
import { createCocktail, getPublishedCocktails, getMyCocktails, getAllCocktailsForAdmin,
    getOneCocktail, publishCocktail, deleteCocktail, rateCocktail } from "../controllers/cocktail.controller";
import { authMiddleware } from "../middleware/auth.middleware";
import { adminMiddleware } from "../middleware/adminMiddleware";
import { upload } from "../middleware/upload";

const router = Router();

router.get("/", getPublishedCocktails);
router.get("/my", authMiddleware, getMyCocktails);
router.get("/admin", authMiddleware, adminMiddleware, getAllCocktailsForAdmin);
router.get("/:id", authMiddleware, getOneCocktail);

router.post("/", authMiddleware, upload.single("image"), createCocktail);
router.patch("/:id/publish", authMiddleware, adminMiddleware, publishCocktail);
router.delete("/:id", authMiddleware, adminMiddleware, deleteCocktail);
router.post("/:id/rate", authMiddleware, rateCocktail);

export default router;