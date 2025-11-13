import { createInvoiceDoc, listInvoices, updateInvoice } from "./appwriteService.js";

export const createInvoice = async (payload) => {
  const { amount, vatPercent = 7.5 } = payload;
  const vatAmount = +(amount * (vatPercent / 100)).toFixed(2);
  const total = +(amount + vatAmount).toFixed(2);
  const doc = { ...payload, vatAmount, total, status: "UNPAID", createdAt: new Date().toISOString() };
  return await createInvoiceDoc(doc);
};

export const markInvoicePaid = async (invoiceId) => {
  const paidAt = new Date().toISOString();
  return await updateInvoice(invoiceId, { status: "PAID", paidAt });
};
