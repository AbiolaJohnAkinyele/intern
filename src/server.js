import express from "express";
import morgan from "morgan";
import dotenv from "dotenv";
import invoiceRoutes from "./routes/invoices.js";
import summaryRoutes from "./routes/summary.js";
import { errorHandler } from "./middleware/errorHandler.js";

dotenv.config();
const app = express();
app.use(express.json());
app.use(morgan("dev"));
app.use("/api/invoices", invoiceRoutes);
app.use("/api/summary", summaryRoutes);
app.use(errorHandler);
const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
