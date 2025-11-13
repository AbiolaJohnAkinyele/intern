import { messaging } from "../config/appwrite.js";

export const sendInvoiceNotification = async (email, subject, message) => {
  try {
    await messaging.createEmail({ to: [email], subject, text: message });
  } catch (err) {
    console.error("Failed to send email:", err.message);
  }
};
