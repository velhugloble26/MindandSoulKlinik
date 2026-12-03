import { z } from "zod";
import connectDB from "../../../../config/dbconnection";
import ClientReviewService from "../../../../services/clientReview";
import {
  serverError,
  success,
  validationError,
} from "../../../../utils/apiResponse";

const emailSchema = z.object({
  email: z.string().trim().email("Enter a valid email address.").max(254),
});

export async function POST(req) {
  try {
    await connectDB();
    const validation = emailSchema.safeParse(await req.json());
    if (!validation.success) {
      return validationError(
        validation.error.issues.map((issue) => issue.message),
        422,
      );
    }
    const review = await ClientReviewService.getReviewByEmail(
      validation.data.email.trim().toLowerCase(),
    );
    return success("Review lookup completed.", {
      exists: Boolean(review),
      review: review
        ? {
            name: review.name,
            email: review.email,
            stars: review.stars,
            image: review.image || "",
            message: review.message || "",
          }
        : null,
    });
  } catch (error) {
    console.error("CHECK_REVIEW_EMAIL_ERROR:", error);
    return serverError("Unable to validate review details.");
  }
}
