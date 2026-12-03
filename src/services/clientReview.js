import mongoose from "mongoose";
import { ClientReview } from "../schema/schema.js";

function escapeRegex(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function duplicateError() {
  const error = new Error("A review already exists with this email address.");
  error.statusCode = 409;
  return error;
}

async function reviewExists({ email, excludeId }) {
  if (!email) return false;
  const filter = {
    email: {
      $regex: `^${escapeRegex(email.trim())}$`,
      $options: "i",
    },
  };
  if (excludeId) filter._id = { $ne: excludeId };

  return Boolean(await ClientReview.exists(filter));
}

async function ensureUniqueReview(criteria) {
  if (await reviewExists(criteria)) throw duplicateError();
}

class ClientReviewService {
  async createReview(data) {
    const review = {
      ...data,
      name: data.name.trim(),
      email: data.email?.trim().toLowerCase() || undefined,
      image: data.image?.trim() || undefined,
      message: data.message?.trim() || "",
    };
    await ensureUniqueReview(review);
    return ClientReview.create(review);
  }

  async hasDuplicateReview(criteria) {
    return reviewExists(criteria);
  }

  async getReviewByEmail(email) {
    if (!email) return null;
    return ClientReview.findOne({
      email: { $regex: `^${escapeRegex(email.trim())}$`, $options: "i" },
    }).lean();
  }

  async getReviewById(reviewId) {
    return ClientReview.findById(reviewId).lean();
  }

  async getPublicReviews({ limit = 12 } = {}) {
    const reviews = await ClientReview.find({})
      .select("name stars image message created_at")
      .sort({ created_at: -1 })
      .limit(limit)
      .lean();
    return reviews.map((review) => ({ ...review, _id: review._id.toString() }));
  }

  async getAllReviews({ page = 1, limit = 20, search } = {}) {
    const filter = search
      ? {
          $or: [
            { name: { $regex: escapeRegex(search), $options: "i" } },
            { email: { $regex: escapeRegex(search), $options: "i" } },
            { message: { $regex: escapeRegex(search), $options: "i" } },
          ],
        }
      : {};
    const skip = (page - 1) * limit;
    const [data, total] = await Promise.all([
      ClientReview.find(filter)
        .sort({ created_at: -1 })
        .skip(skip)
        .limit(limit)
        .lean(),
      ClientReview.countDocuments(filter),
    ]);

    return {
      data,
      pagination: { page, limit, total, totalPages: Math.ceil(total / limit) },
    };
  }

  async updateReview(reviewId, data) {
    const review = await ClientReview.findById(reviewId);
    if (!review) return null;

    const nextEmail =
      data.email === undefined
        ? review.email
        : data.email.trim().toLowerCase() || undefined;
    await ensureUniqueReview({
      email: nextEmail,
      excludeId: review._id,
    });

    for (const field of ["name", "stars", "email", "image", "message"]) {
      if (data[field] !== undefined) {
        review[field] =
          typeof data[field] === "string" ? data[field].trim() : data[field];
      }
    }
    review.email = review.email?.toLowerCase() || undefined;
    review.image = review.image || undefined;
    review.updated_at = new Date();
    return review.save();
  }

  async deleteReview(reviewId) {
    if (!mongoose.isValidObjectId(reviewId)) return null;
    return ClientReview.findByIdAndDelete(reviewId);
  }
}

const clientReviewService = new ClientReviewService();
export default clientReviewService;
