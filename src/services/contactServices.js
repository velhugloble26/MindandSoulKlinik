import { Contents } from "../schema/schema";
import emailServices from "../utils/common/emailServices";

class ContactService {
  async createContact({ name, email, phone, subject, message }) {
    const record = await Contents.create({
      name,
      email,
      phone,
      selectedOption: subject,
      message,
    });

    await Promise.all([
      emailServices.sendEnquiryAlert(record).catch((error) => {
        console.error("CONTACT_ALERT_EMAIL_ERROR:", error);
      }),
      emailServices.sendEnquiryAcknowledgement(record).catch((error) => {
        console.error("CONTACT_ACK_EMAIL_ERROR:", error);
      }),
    ]);

    return record;
  }

  async getAllContacts({ page = 1, limit = 20, search } = {}) {
    const filter = search
      ? {
          $or: [
            { name: { $regex: search, $options: "i" } },
            { email: { $regex: search, $options: "i" } },
            { selectedOption: { $regex: search, $options: "i" } },
          ],
        }
      : {};
    const skip = (page - 1) * limit;
    const [data, total] = await Promise.all([
      Contents.find(filter).sort({ created_at: -1 }).skip(skip).limit(limit),
      Contents.countDocuments(filter),
    ]);
    return {
      data,
      pagination: { page, limit, total, totalPages: Math.ceil(total / limit) },
    };
  }
}
export default ContactService;
