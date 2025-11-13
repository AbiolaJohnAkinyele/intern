import { databases } from "../config/appwrite.js";

const DATABASE_ID = "finance_db";
const INVOICE_COLLECTION = "invoices";

export const createInvoiceDoc = async (data) =>
  await databases.createDocument(DATABASE_ID, INVOICE_COLLECTION, "unique()", data);

export const listInvoices = async (ownerId) =>
  await databases.listDocuments(DATABASE_ID, INVOICE_COLLECTION, [
    { key: "ownerId", value: ownerId }
  ]);

export const updateInvoice = async (invoiceId, data) =>
  await databases.updateDocument(DATABASE_ID, INVOICE_COLLECTION, invoiceId, data);
