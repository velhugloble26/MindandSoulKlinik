import { QuickContacts } from "../schema/schema";
import emailServices from "../utils/common/emailServices";

class QuickQuoteService {
  async createQuickQuote({
    name,
    email,
    phone,
    service,
    preferredSession,
    preferredFormat,
    message,
  }) {
    const selectedOption = service || preferredSession || "Not specified";

    const record = await QuickContacts.create({
      name,
      email,
      phone,
      selectedOption,
      preferredSession: preferredSession || service || "",
      preferredFormat: preferredFormat || "",
      message,
    });

    await Promise.all([
      emailServices.sendEnquiryAlert(record).catch((error) => {
        console.error("QUICK_QUOTE_ALERT_EMAIL_ERROR:", error);
      }),
      emailServices.sendEnquiryAcknowledgement(record).catch((error) => {
        console.error("QUICK_QUOTE_ACK_EMAIL_ERROR:", error);
      }),
    ]);

    return record;
  }

  async getAllQuickQuotes({ page = 1, limit = 20, search } = {}) {
    const filter = search
      ? {
          $or: [
            { name: { $regex: search, $options: "i" } },
            { email: { $regex: search, $options: "i" } },
            { selectedOption: { $regex: search, $options: "i" } },
            { preferredSession: { $regex: search, $options: "i" } },
            { preferredFormat: { $regex: search, $options: "i" } },
            { message: { $regex: search, $options: "i" } },
          ],
        }
      : {};
    const skip = (page - 1) * limit;
    const [data, total] = await Promise.all([
      QuickContacts.find(filter)
        .sort({ created_at: -1 })
        .skip(skip)
        .limit(limit),
      QuickContacts.countDocuments(filter),
    ]);
    return {
      data,
      pagination: { page, limit, total, totalPages: Math.ceil(total / limit) },
    };
  }
}
export default QuickQuoteService;
