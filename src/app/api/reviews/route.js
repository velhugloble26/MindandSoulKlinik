import { z } from "zod";
import connectDB from "../../../config/dbconnection";
import ClientReviewService from "../../../services/clientReview";
import {
  serverError,
  success,
  validationError,
} from "../../../utils/apiResponse";

const reviewSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Name must be at least 2 characters.")
    .max(100),
  email: z.string().trim().email("Enter a valid email address.").max(254),
  stars: z.coerce.number().int().min(1).max(5),
  image: z.string().trim().max(1000).optional().or(z.literal("")),
  message: z.string().trim().max(2000).optional(),
});

export async function GET() {
  try {
    await connectDB();
    return success(
      "Reviews fetched successfully.",
      await ClientReviewService.getPublicReviews(),
    );
  } catch (error) {
    console.error("GET_PUBLIC_REVIEWS_ERROR:", error);
    return serverError("Unable to fetch reviews.");
  }
}

export async function POST(req) {
  try {
    await connectDB();
    const validation = reviewSchema.safeParse(await req.json());
    if (!validation.success) {
      return validationError(
        validation.error.issues.map((issue) => issue.message),
        422,
      );
    }

    const review = await ClientReviewService.createReview(validation.data);
    return success(
      "Thank you for sharing your review.",
      { _id: review._id.toString() },
      201,
    );
  } catch (error) {
    if (error.code === 11000 || error.statusCode === 409) {
      return validationError(error.message, null, 409);
    }
    console.error("CREATE_PUBLIC_REVIEW_ERROR:", error);
    return error.statusCode
      ? validationError(error.message, null, error.statusCode)
      : serverError("Unable to submit your review.");
  }
}

export async function PATCH(req) {
  try {
    await connectDB();
    const validation = reviewSchema.safeParse(await req.json());
    if (!validation.success) {
      return validationError(
        validation.error.issues.map((issue) => issue.message),
        422,
      );
    }
    const email = validation.data.email.trim().toLowerCase();
    const existingReview = await ClientReviewService.getReviewByEmail(email);
    if (!existingReview) return validationError("Review not found.", null, 404);
    const review = await ClientReviewService.updateReview(existingReview._id, {
      ...validation.data,
      email,
    });
    return success("Your review has been updated.", {
      _id: review._id.toString(),
    });
  } catch (error) {
    if (error.code === 11000 || error.statusCode === 409) {
      return validationError(
        "A review already exists with this email address.",
        null,
        409,
      );
    }
    console.error("UPDATE_PUBLIC_REVIEW_ERROR:", error);
    return serverError("Unable to update your review.");
  }
}
