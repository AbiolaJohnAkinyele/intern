import express from "express";
import { getSummary } from "../controllers/summaryController.js";
import { verifyUser } from "../middleware/auth.js";

const router = express.Router();
router.get("/", verifyUser, getSummary);
export default router;
