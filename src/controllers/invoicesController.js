import * as invoiceService from "../services/invoiceService.js";
import * as notificationService from "../services/notificationService.js";

export const createInvoice = async (req, res, next) => {
  try {
    const ownerId = req.user?.$id;
    const invoice = await invoiceService.createInvoice({ ...req.body, ownerId });
    await notificationService.sendInvoiceNotification(
      req.body.clientEmail,
      "New Invoice Created",
      `An invoice of ₦${invoice.total} has been created.`
    );
    res.status(201).json(invoice);
  } catch (err) {
    next(err);
  }
};

export const markPaid = async (req, res, next) => {
  try {
    const { id } = req.params;
    const updated = await invoiceService.markInvoicePaid(id);
    await notificationService.sendInvoiceNotification(
      req.body.clientEmail,
      "Invoice Paid",
      "Your invoice has been marked as paid."
    );
    res.json(updated);
  } catch (err) {
    next(err);
  }
};
