import express from "express";
import { createInvoice, markPaid } from "../controllers/invoicesController.js";
import { verifyUser } from "../middleware/auth.js";

const router = express.Router();
router.post("/", verifyUser, createInvoice);
router.patch("/:id/mark-paid", verifyUser, markPaid);
export default router;
