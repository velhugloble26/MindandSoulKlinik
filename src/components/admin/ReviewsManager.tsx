/* eslint-disable react-hooks/set-state-in-effect */
"use client";

import {
  DragEvent,
  FormEvent,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";
import { ImagePlus, LoaderCircle, Trash2, UploadCloud } from "lucide-react";
import {
  ADMIN_REVIEW,
  ADMIN_REVIEWS,
  UPLOAD_IMAGE,
} from "@/utils/api";
import {
  ConfirmModal,
  EmptyState,
  fieldClass,
  LoadingState,
  Modal,
  Notice,
  PageHeader,
  Pager,
  Pagination,
  requestApi,
  SearchBar,
} from "./AdminUI";
import Image from "next/image";

type Review = {
  _id: string;
  name: string;
  email?: string;
  stars: number;
  image?: string;
  message?: string;
  created_at?: string;
};

type ReviewDraft = {
  name: string;
  email: string;
  stars: string;
  image: string;
  message: string;
};

const blankDraft: ReviewDraft = {
  name: "",
  email: "",
  stars: "5",
  image: "",
  message: "",
};

export default function ReviewsManager() {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [expandedReviewIds, setExpandedReviewIds] = useState<Set<string>>(
    () => new Set(),
  );
  const [pagination, setPagination] = useState<Pagination>();
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [editing, setEditing] = useState<Review | "new" | null>(null);
  const [draft, setDraft] = useState<ReviewDraft>(blankDraft);
  const [saving, setSaving] = useState(false);
  const [uploadingImage, setUploadingImage] = useState(false);
  const [uploadError, setUploadError] = useState("");
  const [draggingImage, setDraggingImage] = useState(false);
  const [deleting, setDeleting] = useState<Review | null>(null);
  const [deletingBusy, setDeletingBusy] = useState(false);
  const imageInputRef = useRef<HTMLInputElement>(null);

  const loadReviews = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const query = new URLSearchParams({ page: String(page), limit: "20" });
      if (search) query.set("search", search);
      const payload = await requestApi(`${ADMIN_REVIEWS}?${query}`);
      setReviews(payload.data?.data || []);
      setPagination(payload.data?.pagination);
    } catch (loadError) {
      setError(
        loadError instanceof Error
          ? loadError.message
          : "Unable to load reviews.",
      );
    } finally {
      setLoading(false);
    }
  }, [page, search]);

  useEffect(() => {
    loadReviews();
  }, [loadReviews]);

  function toggleReviewExpansion(reviewId: string) {
    setExpandedReviewIds((current) => {
      const next = new Set(current);
      if (next.has(reviewId)) {
        next.delete(reviewId);
      } else {
        next.add(reviewId);
      }
      return next;
    });
  }

  function openForm(review: Review | "new") {
    setNotice("");
    setError("");
    setUploadError("");
    setDraggingImage(false);
    setEditing(review);
    setDraft(
      review === "new"
        ? blankDraft
        : {
            name: review.name,
            email: review.email || "",
            stars: String(review.stars),
            image: review.image || "",
            message: review.message || "",
          },
    );
  }

  async function uploadReviewImage(file?: File) {
    if (!file) return;
    setUploadError("");

    if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
      setUploadError("Choose a JPG, PNG, or WEBP photo.");
      return;
    }
    if (file.size > 8 * 1024 * 1024) {
      setUploadError("Image size must not exceed 8 MB.");
      return;
    }

    setUploadingImage(true);
    try {
      const formData = new FormData();
      formData.set("image", file);
      formData.set("folder", "reviews");
      const payload = await requestApi(`${UPLOAD_IMAGE}?folder=reviews`, {
        method: "POST",
        body: formData,
      });
      if (typeof payload.data?.url !== "string" || !payload.data.url) {
        throw new Error("Upload response did not include an image URL.");
      }
      setDraft((current) => ({ ...current, image: payload.data.url }));
    } catch (uploadFailure) {
      setUploadError(
        uploadFailure instanceof Error
          ? uploadFailure.message
          : "Image upload failed.",
      );
    } finally {
      setUploadingImage(false);
      if (imageInputRef.current) imageInputRef.current.value = "";
    }
  }

  function handleImageDrop(event: DragEvent<HTMLDivElement>) {
    event.preventDefault();
    setDraggingImage(false);
    if (!uploadingImage) {
      void uploadReviewImage(event.dataTransfer.files[0]);
    }
  }

  async function saveReview(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!editing) return;
    if (uploadingImage) {
      setUploadError("Please wait for the photo upload to finish.");
      return;
    }
    setSaving(true);
    setError("");
    setNotice("");
    try {
      const isNew = editing === "new";
      const payload = await requestApi(
        isNew ? ADMIN_REVIEWS : ADMIN_REVIEW(editing._id),
        {
          method: isNew ? "POST" : "PATCH",
          body: JSON.stringify(draft),
        },
      );
      setNotice(payload.message || "Review saved successfully.");
      setEditing(null);
      await loadReviews();
    } catch (saveError) {
      setError(
        saveError instanceof Error ? saveError.message : "Unable to save review.",
      );
    } finally {
      setSaving(false);
    }
  }

  async function removeReview() {
    if (!deleting) return;
    setDeletingBusy(true);
    setError("");
    setNotice("");
    try {
      const payload = await requestApi(ADMIN_REVIEW(deleting._id), {
        method: "DELETE",
      });
      setNotice(payload.message || "Review deleted successfully.");
      setDeleting(null);
      await loadReviews();
    } catch (deleteError) {
      setError(
        deleteError instanceof Error
          ? deleteError.message
          : "Unable to delete review.",
      );
    } finally {
      setDeletingBusy(false);
    }
  }

  return (
    <>
      <PageHeader
        eyebrow="Website content"
        title="Customer reviews"
        description="Create, edit, and remove customer reviews displayed on the public website."
        action={
          <button
            type="button"
            className="btn-primary"
            onClick={() => openForm("new")}
          >
            Add review
          </button>
        }
      />
      {notice && <Notice kind="success">{notice}</Notice>}
      {error && <Notice>{error}</Notice>}
      <SearchBar
        value={search}
        onChange={(value) => {
          setSearch(value);
          setPage(1);
        }}
        placeholder="Search name, email or review"
      />
      {loading ? (
        <LoadingState label="Loading customer reviews…" />
      ) : reviews.length === 0 ? (
        <EmptyState
          title="No reviews found"
          body={search ? "Try a different search." : "Add a review to get started."}
        />
      ) : (
        <div className="admin-table-wrap">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Rating</th>
                <th>Review</th>
                <th>Submitted</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {reviews.map((review) => (
                <tr key={review._id}>
                  <td className="min-w-[140px] font-semibold">
                    {review.name}
                  </td>
                  <td className="min-w-[180px]">{review.email || "—"}</td>
                  <td className="whitespace-nowrap">
                    <span className="text-amber-600">
                      {"★".repeat(review.stars)}
                    </span>
                    <span className="ui-muted"> ({review.stars}/5)</span>
                  </td>
                  <td className="min-w-[240px] max-w-lg">
                    {review.message ? (
                      <>
                        <p
                          className={`whitespace-pre-wrap break-words ${
                            expandedReviewIds.has(review._id)
                              ? ""
                              : "line-clamp-3"
                          }`}
                        >
                          {review.message}
                        </p>
                        {review.message.length > 120 && (
                          <button
                            type="button"
                            className="mt-1 text-sm font-semibold ui-link-accent underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-soft-teal"
                            onClick={() =>
                              toggleReviewExpansion(review._id)
                            }
                          >
                            {expandedReviewIds.has(review._id)
                              ? "See less"
                              : "See more"}
                          </button>
                        )}
                      </>
                    ) : (
                      "—"
                    )}
                  </td>
                  <td className="min-w-[140px]">
                    {review.created_at
                      ? new Date(review.created_at).toLocaleDateString(
                          "en-IN",
                          { dateStyle: "medium" },
                        )
                      : "—"}
                  </td>
                  <td>
                    <div className="flex gap-2">
                      <button
                        type="button"
                        className="admin-button-secondary"
                        onClick={() => openForm(review)}
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        className="admin-button-danger"
                        onClick={() => setDeleting(review)}
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      <Pager value={pagination} onChange={setPage} />

      {editing && (
        <Modal
          title={editing === "new" ? "Add review" : "Edit review"}
          onClose={() => {
            if (!saving && !uploadingImage) setEditing(null);
          }}
        >
          <form className="space-y-4" onSubmit={saveReview}>
            <label className="block text-sm font-medium">
              Name *
              <input
                required
                minLength={2}
                maxLength={100}
                className={`${fieldClass} mt-1 w-full`}
                value={draft.name}
                onChange={(event) =>
                  setDraft({ ...draft, name: event.target.value })
                }
              />
            </label>
            <label className="block text-sm font-medium">
              Email address
              <input
                type="email"
                maxLength={254}
                className={`${fieldClass} mt-1 w-full`}
                value={draft.email}
                onChange={(event) =>
                  setDraft({ ...draft, email: event.target.value })
                }
              />
            </label>
            <label className="block text-sm font-medium">
              Rating *
              <select
                required
                className={`${fieldClass} mt-1 w-full`}
                value={draft.stars}
                onChange={(event) =>
                  setDraft({ ...draft, stars: event.target.value })
                }
              >
                {[5, 4, 3, 2, 1].map((rating) => (
                  <option key={rating} value={rating}>
                    {rating} {rating === 1 ? "star" : "stars"}
                  </option>
                ))}
              </select>
            </label>
            <div>
              <span className="text-sm font-medium">Photo (optional)</span>
              <input
                ref={imageInputRef}
                type="file"
                accept="image/jpeg,image/png,image/webp,.jpg,.jpeg,.png,.webp"
                className="sr-only"
                aria-label="Choose a JPG, PNG, or WEBP photo"
                disabled={saving || uploadingImage}
                onChange={(event) =>
                  void uploadReviewImage(event.target.files?.[0])
                }
              />
              {draft.image ? (
                <div className="mt-2 flex flex-col gap-3 rounded-xl border border-outline-variant bg-surface-container-low p-3 sm:flex-row sm:items-center">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <Image
                    src={draft.image}
                    alt="Review photo preview"
                    className="h-24 w-full rounded-lg object-cover sm:w-28"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="font-semibold">
                      {uploadingImage ? "Uploading your photo…" : "Photo ready"}
                    </p>
                    <p className="mt-1 text-sm ui-muted">
                      {uploadingImage
                        ? "Please wait while it uploads."
                        : "This photo will appear with the review."}
                    </p>
                  </div>
                  <div className="flex shrink-0 gap-2">
                    <button
                      type="button"
                      className="admin-button-secondary"
                      disabled={saving || uploadingImage}
                      onClick={() => imageInputRef.current?.click()}
                    >
                      Change
                    </button>
                    <button
                      type="button"
                      className="admin-button-secondary inline-flex items-center gap-1"
                      disabled={saving || uploadingImage}
                      onClick={() =>
                        setDraft((current) => ({ ...current, image: "" }))
                      }
                    >
                      <Trash2 size={16} aria-hidden="true" />
                      Remove
                    </button>
                  </div>
                </div>
              ) : (
                <div
                  role="button"
                  tabIndex={0}
                  aria-label="Upload a JPG, PNG, or WEBP photo"
                  className={`mt-2 flex min-h-32 cursor-pointer flex-col items-center justify-center rounded-xl border border-dashed px-4 py-6 text-center transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-soft-teal ${
                    draggingImage
                      ? "border-soft-teal bg-surface-container"
                      : "border-outline-variant bg-surface-container-lowest hover:border-soft-teal hover:bg-surface-container-low"
                  }`}
                  onClick={() => imageInputRef.current?.click()}
                  onKeyDown={(event) => {
                    if (event.key === "Enter" || event.key === " ") {
                      event.preventDefault();
                      imageInputRef.current?.click();
                    }
                  }}
                  onDragOver={(event) => {
                    event.preventDefault();
                    if (!saving && !uploadingImage) setDraggingImage(true);
                  }}
                  onDragLeave={() => setDraggingImage(false)}
                  onDrop={handleImageDrop}
                >
                  {uploadingImage ? (
                    <LoaderCircle
                      className="mb-2 animate-spin text-soft-teal"
                      size={28}
                      aria-hidden="true"
                    />
                  ) : (
                    <span className="mb-2 inline-flex h-11 w-11 items-center justify-center rounded-full bg-primary-fixed text-soft-teal">
                      {draggingImage ? (
                        <ImagePlus size={22} aria-hidden="true" />
                      ) : (
                        <UploadCloud size={22} aria-hidden="true" />
                      )}
                    </span>
                  )}
                  <span className="font-semibold">
                    {uploadingImage ? "Uploading photo…" : "Upload Your Photo"}
                  </span>
                  <span className="mt-1 text-sm ui-muted">
                    Click to upload or drag and drop
                  </span>
                  <span className="mt-1 text-xs ui-muted">
                    JPG, PNG, or WEBP · Max 8 MB
                  </span>
                </div>
              )}
              {uploadError && (
                <p className="mt-2 text-sm text-error" role="alert">
                  {uploadError}
                </p>
              )}
            </div>
            <label className="block text-sm font-medium">
              Review
              <textarea
                rows={4}
                maxLength={2000}
                className={`${fieldClass} mt-1 w-full`}
                value={draft.message}
                onChange={(event) =>
                  setDraft({ ...draft, message: event.target.value })
                }
              />
            </label>
            {error && <Notice>{error}</Notice>}
            <div className="flex justify-end gap-3">
              <button
                type="button"
                className="admin-button-secondary"
                disabled={saving || uploadingImage}
                onClick={() => setEditing(null)}
              >
                Cancel
              </button>
              <button
                type="submit"
                className="btn-primary"
                disabled={saving || uploadingImage}
              >
                {saving ? "Saving…" : uploadingImage ? "Uploading…" : "Save review"}
              </button>
            </div>
          </form>
        </Modal>
      )}

      {deleting && (
        <ConfirmModal
          title="Delete review?"
          message={`This will permanently remove the review from ${deleting.name}.`}
          busy={deletingBusy}
          error={error}
          onClose={() => {
            if (!deletingBusy) setDeleting(null);
          }}
          onConfirm={removeReview}
        />
      )}
    </>
  );
}
