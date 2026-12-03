import { z } from "zod";
import connectDB from "../../../../config/dbconnection";
import ClientReviewService from "../../../../services/clientReview";
import { requireAdmin } from "../../../../utils/auth";
import {
  serverError,
  success,
  validationError,
} from "../../../../utils/apiResponse";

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

export async function GET(req) {
  try {
    await connectDB();
    const auth = await requireAdmin(req);
    if (auth.error) return auth.error;

    const { searchParams } = new URL(req.url);
    const page = Math.max(Number(searchParams.get("page") || 1), 1);
    const limit = Math.min(
      Math.max(Number(searchParams.get("limit") || 20), 1),
      100,
    );
    const search = searchParams.get("search")?.trim() || undefined;

    return success(
      "Reviews fetched successfully.",
      await ClientReviewService.getAllReviews({ page, limit, search }),
    );
  } catch (error) {
    console.error("GET_ADMIN_REVIEWS_ERROR:", error);
    return serverError("Unable to fetch reviews.");
  }
}

export async function POST(req) {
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

    const review = await ClientReviewService.createReview(validation.data);
    return success(
      "Review created successfully.",
      { _id: review._id.toString() },
      201,
    );
  } catch (error) {
    console.error("CREATE_ADMIN_REVIEW_ERROR:", error);
    if (error.code === 11000 || error.statusCode === 409) {
      return validationError(
        "A review already exists with this email address.",
        null,
        409,
      );
    }
    return error.statusCode
      ? validationError(error.message, null, error.statusCode)
      : serverError("Unable to create review.");
  }
}
