import { databases } from "../config/appwrite.js";
const DATABASE_ID = "finance_db";
const INVOICE_COLLECTION = "invoices";

export const getSummary = async (req, res, next) => {
  try {
    const ownerId = req.user?.$id;
    const invoices = await databases.listDocuments(DATABASE_ID, INVOICE_COLLECTION, [
      { key: "ownerId", value: ownerId }
    ]);

    const data = invoices.documents;
    const totalRevenue = data.filter(i => i.status === "PAID").reduce((sum, i) => sum + i.total, 0);
    const totalVAT = data.filter(i => i.status === "PAID").reduce((sum, i) => sum + i.vatAmount, 0);
    const outstanding = data.filter(i => i.status === "UNPAID");
    const outstandingTotal = outstanding.reduce((sum, i) => sum + i.total, 0);

    res.json({ totalRevenue, totalVAT, outstanding: { count: outstanding.length, total: outstandingTotal } });
  } catch (err) {
    next(err);
  }
};
