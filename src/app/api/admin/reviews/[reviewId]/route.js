import { z } from "zod";
import mongoose from "mongoose";
import connectDB from "../../../../../config/dbconnection";
import ClientReviewService from "../../../../../services/clientReview";
import { requireAdmin } from "../../../../../utils/auth";
import {
  serverError,
  success,
  validationError,
} from "../../../../../utils/apiResponse";

const reviewSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Name must be at least 2 characters.")
    .max(100),
  email: z
    .string()
    .trim()
    .email("Enter a valid email address.")
    .max(254)
    .optional()
    .or(z.literal("")),
  stars: z.coerce.number().int().min(1).max(5),
  image: z.string().trim().max(1000).optional().or(z.literal("")),
  message: z.string().trim().max(2000).optional(),
});

export async function PATCH(req, { params }) {
  try {
    await connectDB();
    const auth = await requireAdmin(req);
    if (auth.error) return auth.error;

    const validation = reviewSchema.safeParse(await req.json());
    if (!validation.success) {
      return validationError(
        validation.error.issues.map((issue) => issue.message),
        422,
      );
    }

    const { reviewId } = await params;
    if (!mongoose.isValidObjectId(reviewId)) {
      return validationError("Review not found.", null, 404);
    }

    const review = await ClientReviewService.updateReview(
      reviewId,
      validation.data,
    );
    if (!review) return validationError("Review not found.", null, 404);

    return success("Review updated successfully.", {
      _id: review._id.toString(),
    });
  } catch (error) {
    console.error("UPDATE_ADMIN_REVIEW_ERROR:", error);
    if (error.code === 11000 || error.statusCode === 409) {
      return validationError(
        "A review already exists with this email address.",
        null,
        409,
      );
    }
    return serverError("Unable to update review.");
  }
}

export async function DELETE(req, { params }) {
  try {
    await connectDB();
    const auth = await requireAdmin(req);
    if (auth.error) return auth.error;

    const { reviewId } = await params;
    if (!mongoose.isValidObjectId(reviewId)) {
      return validationError("Review not found.", null, 404);
    }

    const review = await ClientReviewService.deleteReview(reviewId);
    if (!review) return validationError("Review not found.", null, 404);

    return success("Review deleted successfully.");
  } catch (error) {
    console.error("DELETE_ADMIN_REVIEW_ERROR:", error);
    return serverError("Unable to delete review.");
  }
}
