/* eslint-disable react-hooks/set-state-in-effect */
"use client";

import {
  FormEvent,
  DragEvent,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";
import {
  ChevronRight,
  ImagePlus,
  LoaderCircle,
  Star,
  Trash2,
  UploadCloud,
} from "lucide-react";
import { CLIENT_REVIEWS, UPLOAD_IMAGE } from "@/utils/api";

type Review = {
  _id: string;
  name: string;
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

const emptyDraft: ReviewDraft = {
  name: "",
  email: "",
  stars: "",
  image: "",
  message: "",
};

export default function ReviewExperience() {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [expandedReview, setExpandedReview] = useState<Review | null>(null);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [draft, setDraft] = useState<ReviewDraft>(emptyDraft);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [submitSuccess, setSubmitSuccess] = useState("");
  const [editMode, setEditMode] = useState(false);
  const [hoveredRating, setHoveredRating] = useState(0);
  const [previewUrl, setPreviewUrl] = useState("");
  const [selectedImageFile, setSelectedImageFile] = useState<File | null>(null);
  const [uploadingImage, setUploadingImage] = useState(false);
  const [uploadError, setUploadError] = useState("");
  const [draggingImage, setDraggingImage] = useState(false);
  const [carouselIndex, setCarouselIndex] = useState(0);
  const [carouselPaused, setCarouselPaused] = useState(false);
  const [carouselStep, setCarouselStep] = useState(0);
  const [carouselResetting, setCarouselResetting] = useState(false);
  const carouselViewportRef = useRef<HTMLDivElement>(null);
  const firstReviewColumnRef = useRef<HTMLDivElement>(null);
  const carouselTrackRef = useRef<HTMLDivElement>(null);
  const expandedReviewTriggerRef = useRef<HTMLButtonElement>(null);
  const expandedReviewCloseRef = useRef<HTMLButtonElement>(null);
  const imageInputRef = useRef<HTMLInputElement>(null);
  const previewUrlRef = useRef("");
  const reviewColumnCount = Math.ceil(reviews.length / 2);
  const reviewColumns = Array.from({ length: reviewColumnCount }, (_, index) =>
    reviews.slice(index * 2, index * 2 + 2),
  );
  const carouselColumns =
    reviewColumnCount > 1
      ? [...reviewColumns, ...reviewColumns, ...reviewColumns]
      : reviewColumns;

  useEffect(() => {
    const viewport = carouselViewportRef.current;
    const column = firstReviewColumnRef.current;
    const track = carouselTrackRef.current;
    if (!viewport || !column || !track) return;

    const measureStep = () => {
      const gap = Number.parseFloat(getComputedStyle(track).columnGap) || 0;
      setCarouselStep(column.getBoundingClientRect().width + gap);
    };

    measureStep();
    const observer = new ResizeObserver(measureStep);
    observer.observe(viewport);
    observer.observe(column);
    return () => observer.disconnect();
  }, [reviews.length]);

  useEffect(() => {
    if (
      reviewColumnCount < 2 ||
      carouselPaused ||
      carouselStep === 0 ||
      expandedReview
    )
      return;
    const timer = window.setInterval(() => {
      setCarouselIndex((index) =>
        index >= reviewColumnCount ? 0 : index + 1,
      );
    }, 2000);
    return () => window.clearInterval(timer);
  }, [
    carouselIndex,
    carouselPaused,
    carouselStep,
    expandedReview,
    reviewColumnCount,
  ]);

  useEffect(() => {
    if (!carouselResetting) return;
    const frame = window.requestAnimationFrame(() =>
      setCarouselResetting(false),
    );
    return () => window.cancelAnimationFrame(frame);
  }, [carouselResetting]);

  useEffect(() => {
    if (!expandedReview) return;
    expandedReviewCloseRef.current?.focus();
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setExpandedReview(null);
        expandedReviewTriggerRef.current?.focus();
      }
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [expandedReview]);

  function advanceCarousel() {
    if (reviewColumnCount > 1) {
      setCarouselIndex((index) =>
        index >= reviewColumnCount ? 0 : index + 1,
      );
    }
  }

  function closeExpandedReview() {
    setExpandedReview(null);
    expandedReviewTriggerRef.current?.focus();
  }

  const clearImagePreview = useCallback(() => {
    if (previewUrlRef.current) {
      URL.revokeObjectURL(previewUrlRef.current);
      previewUrlRef.current = "";
    }
    setPreviewUrl("");
  }, []);

  useEffect(
    () => () => {
      if (previewUrlRef.current) URL.revokeObjectURL(previewUrlRef.current);
    },
    [],
  );

  const loadReviews = useCallback(async (showLoading = false) => {
    if (showLoading) setLoading(true);
    setLoadError("");
    try {
      const response = await fetch(CLIENT_REVIEWS, { cache: "no-store" });
      const payload = await response.json();
      if (!response.ok || !payload?.success) {
        throw new Error(payload?.message || "Unable to load reviews.");
      }
      setReviews(Array.isArray(payload.data) ? payload.data : []);
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "Unable to load reviews.";
      setLoadError(message);
      console.error("CLIENT_REVIEWS_LOAD_ERROR:", error);
    } finally {
      if (showLoading) setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadReviews(true);
  }, [loadReviews]);

  const openForm = useCallback(() => {
    clearImagePreview();
    setSelectedImageFile(null);
    setDraft(emptyDraft);
    setSubmitError("");
    setSubmitSuccess("");
    setEditMode(false);
    setUploadError("");
    setHoveredRating(0);
    setModalOpen(true);
  }, [clearImagePreview]);

  useEffect(() => {
    const handleOpenReviewForm = () => openForm();
    window.addEventListener("open-review-form", handleOpenReviewForm);

    if (window.location.hash === "#add-review") {
      openForm();
      window.history.replaceState(null, "", window.location.pathname);
    }

    return () =>
      window.removeEventListener("open-review-form", handleOpenReviewForm);
  }, [openForm]);

  async function uploadReviewImage(file?: File) {
    if (!file) return;
    setUploadError("");

    const acceptedTypes = ["image/jpeg", "image/png", "image/webp"];
    if (!acceptedTypes.includes(file.type)) {
      setUploadError("Choose a JPG, JPEG, PNG, or WEBP image.");
      return;
    }
    if (file.size > 8 * 1024 * 1024) {
      setUploadError("Image size must not exceed 8 MB.");
      return;
    }

    clearImagePreview();
    setSelectedImageFile(file);
    const localPreview = URL.createObjectURL(file);
    previewUrlRef.current = localPreview;
    setPreviewUrl(localPreview);
    setDraft((current) => ({ ...current, image: "" }));
    setUploadingImage(true);
    try {
      const formData = new FormData();
      formData.set("image", file);
      formData.set("folder", "reviews");
      const response = await fetch(`${UPLOAD_IMAGE}?folder=reviews`, {
        method: "POST",
        body: formData,
      });
      const payload = await response.json();
      if (!response.ok || !payload?.success) {
        const detail = Array.isArray(payload?.errors)
          ? payload.errors.join(" ")
          : payload?.message;
        throw new Error(detail || "Image upload failed. Please try again.");
      }
      if (typeof payload.data?.url !== "string" || !payload.data.url) {
        throw new Error("Upload response did not include an image URL.");
      }
      setDraft((current) => ({ ...current, image: payload.data.url }));
      setSelectedImageFile(null);
    } catch (error) {
      setUploadError(
        error instanceof Error ? error.message : "Image upload failed.",
      );
      setDraft((current) => ({ ...current, image: "" }));
    } finally {
      setUploadingImage(false);
      if (imageInputRef.current) imageInputRef.current.value = "";
    }
  }

  function removeReviewImage() {
    if (uploadingImage) return;
    clearImagePreview();
    setSelectedImageFile(null);
    setUploadError("");
    setDraft((current) => ({ ...current, image: "" }));
    if (imageInputRef.current) imageInputRef.current.value = "";
  }

  function handleImageDrop(event: DragEvent<HTMLDivElement>) {
    event.preventDefault();
    setDraggingImage(false);
    if (!uploadingImage) {
      void uploadReviewImage(event.dataTransfer.files[0]);
    }
  }

  async function requestExistingReview() {
    const email = draft.email.trim().toLowerCase();
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || editMode) return;
    setSubmitError("");
    try {
      const response = await fetch(`${CLIENT_REVIEWS}/check`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const payload = await response.json();
      if (!response.ok || !payload?.success)
        throw new Error(payload?.message || "Unable to validate this email.");
      const review = payload.data?.review;
      if (payload.data?.exists && review) {
        setDraft({
          name: review.name || "",
          email: review.email || email,
          stars: String(review.stars || ""),
          image: review.image || "",
          message: review.message || "",
        });
        setEditMode(true);
        setSubmitSuccess("Your existing review is ready to update.");
      } else {
        setEditMode(false);
      }
    } catch (error) {
      setSubmitError(
        error instanceof Error
          ? error.message
          : "Unable to validate this email.",
      );
    }
  }

  async function submitReview(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitError("");
    setSubmitSuccess("");
    if (!draft.name.trim() || !draft.email.trim() || !draft.stars) {
      setSubmitError("Complete your name, email address, and star rating.");
      return;
    }
    if (uploadingImage) {
      setSubmitError("Please wait for the photo upload to finish.");
      return;
    }
    setSubmitting(true);
    try {
      const response = await fetch(CLIENT_REVIEWS, {
        method: editMode ? "PATCH" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: draft.name,
          email: draft.email,
          stars: draft.stars,
          image: draft.image,
          message: draft.message,
        }),
      });
      const payload = await response.json();
      if (!response.ok || !payload?.success) {
        if (!editMode && response.status === 409) {
          await requestExistingReview();
          return;
        }
        throw new Error(payload?.message || "Unable to save your review.");
      }
      setSubmitSuccess(payload.message);
      setDraft(emptyDraft);
      setEditMode(false);
      await loadReviews();
    } catch (error) {
      setSubmitError(
        error instanceof Error ? error.message : "Unable to save your review.",
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="design-system-page">
      <section
        aria-labelledby="customer-reviews-heading"
        className="surface-base px-[clamp(1rem,4vw,4rem)] py-section"
      >
        <div className="mx-auto max-w-[1200px]">
          <div className="mx-auto mb-10 max-w-2xl text-center">
            <p className="text-label-md uppercase tracking-[0.18em] ui-accent">
              Shared with care
            </p>
            <h2
              id="customer-reviews-heading"
              className="text-headline-lg mt-2 ui-heading"
            >
              Words from our clients
            </h2>
            <p className="mt-3 text-body-md ui-copy">
              Every journey is personal. These reflections are shared by people
              who have chosen to tell us about theirs.
            </p>
          </div>

          {loading ? (
            <p className="text-center text-body-md ui-muted" role="status">
              Loading reviews…
            </p>
          ) : loadError ? (
            <div className="text-center" role="alert">
              <p className="text-body-md ui-copy">{loadError}</p>
              <button
                type="button"
                className="btn btn-primary mt-3"
                onClick={() => loadReviews(true)}
              >
                Try again
              </button>
            </div>
          ) : reviews.length === 0 ? (
            <p className="text-center text-body-md ui-muted">
              No reviews have been shared yet. You can be the first.
            </p>
          ) : (
            <div
              className="relative"
              onMouseEnter={() => setCarouselPaused(true)}
              onMouseLeave={() => setCarouselPaused(false)}
              onFocusCapture={() => setCarouselPaused(true)}
              onBlurCapture={(event) => {
                if (!event.currentTarget.contains(event.relatedTarget)) {
                  setCarouselPaused(false);
                }
              }}
            >
              <div
                ref={carouselViewportRef}
                className="overflow-hidden"
                aria-label="Customer reviews carousel"
              >
                <div
                  ref={carouselTrackRef}
                  className="flex w-full gap-4"
                  style={{
                    transform: `translate3d(-${carouselIndex * carouselStep}px, 0, 0)`,
                    transition: carouselResetting
                      ? "none"
                      : "transform 700ms cubic-bezier(0.16, 1, 0.3, 1)",
                  }}
                  onTransitionEnd={(event) => {
                    if (
                      event.target === event.currentTarget &&
                      carouselIndex === reviewColumnCount
                    ) {
                      setCarouselIndex(0);
                      setCarouselResetting(true);
                    }
                  }}
                  aria-live="off"
                >
                  {carouselColumns.map((column, columnIndex) => (
                    <div
                      key={`review-column-${columnIndex}`}
                      ref={
                        columnIndex === 0
                          ? firstReviewColumnRef
                          : undefined
                      }
                      className="flex shrink-0 basis-[calc(80%_-_0.2rem)] flex-col gap-4 sm:basis-[calc(47.62%_-_0.524rem)] lg:basis-[calc(40%_-_0.6rem)]"
                    >
                      {column.map((review, rowIndex) => (
                        <article
                          key={`${review._id}-${columnIndex}-${rowIndex}`}
                          className="surface-lowest flex h-[240px] w-full shrink-0 flex-col rounded-xl border border-surface p-5 shadow-sm sm:h-[240px]"
                          aria-label={`Review by ${review.name}`}
                        >
                          <div
                            className="ui-accent mb-3 flex shrink-0 gap-1"
                            aria-label={`${review.stars} out of 5 stars`}
                          >
                            {Array.from({ length: 5 }, (_, starIndex) => (
                              <span key={starIndex} aria-hidden="true">
                                {starIndex < review.stars ? "★" : "☆"}
                              </span>
                            ))}
                          </div>
                          {review.message && (
                            <>
                              <p className="mb-2 line-clamp-3 min-h-0 flex-1 overflow-hidden whitespace-pre-wrap break-words text-body-md ui-copy">
                                “{review.message}”
                              </p>
                              <button
                                type="button"
                                className="ui-heading mb-3 shrink-0 self-start text-sm font-semibold underline-offset-4 hover:underline"
                                onClick={(event) => {
                                  expandedReviewTriggerRef.current =
                                    event.currentTarget;
                                  setExpandedReview(review);
                                }}
                              >
                                See more
                              </button>
                            </>
                          )}
                          <div className="mt-auto flex shrink-0 items-center gap-3 border-t border-surface pt-3">
                            <span className="card-therapy ui-heading relative inline-flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-full text-sm font-semibold">
                              <span aria-hidden="true">
                                {review.name.trim().charAt(0).toUpperCase()}
                              </span>
                              {review.image && (
                                /* eslint-disable-next-line @next/next/no-img-element */
                                <img
                                  src={review.image}
                                  alt=""
                                  loading="lazy"
                                  className="absolute inset-0 h-full w-full object-cover"
                                  onError={(event) => {
                                    event.currentTarget.style.display = "none";
                                  }}
                                />
                              )}
                            </span>
                            <div className="min-w-0">
                              <p className="truncate font-semibold ui-heading">
                                {review.name}
                              </p>
                              {review.created_at && (
                                <time
                                  className="mt-1 block text-sm ui-muted"
                                  dateTime={review.created_at}
                                >
                                  {new Intl.DateTimeFormat("en-IN", {
                                    dateStyle: "medium",
                                  }).format(new Date(review.created_at))}
                                </time>
                              )}
                            </div>
                          </div>
                        </article>
                      ))}
                    </div>
                  ))}
                </div>
              </div>
              {reviewColumnCount > 1 && (
                <button
                  type="button"
                  aria-label="Show more reviews"
                  onClick={advanceCarousel}
                  className="surface-accent absolute right-2 top-1/2 z-10 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-surface shadow-lg transition hover:opacity-90 sm:right-3"
                >
                  <ChevronRight size={22} aria-hidden="true" />
                </button>
              )}
            </div>
          )}
        </div>
      </section>

      {expandedReview && (
        <div
          className="fixed inset-0 z-[60] grid place-items-center overflow-y-auto bg-[color-mix(in_srgb,var(--heading)_55%,transparent)] p-4 backdrop-blur-sm"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              closeExpandedReview();
            }
          }}
        >
          <section
            role="dialog"
            aria-modal="true"
            aria-labelledby="expanded-review-heading"
            className="surface-lowest my-auto max-h-[92vh] w-full max-w-xl overflow-y-auto rounded-2xl border border-surface p-5 shadow-2xl sm:p-8"
          >
            <div className="mb-5 flex items-start justify-between gap-4">
              <div>
                <p className="text-label-md uppercase tracking-[0.16em] ui-accent">
                  Shared with care
                </p>
                <h2
                  id="expanded-review-heading"
                  className="text-headline-md mt-1 ui-heading"
                >
                  Review from {expandedReview.name}
                </h2>
              </div>
              <button
                type="button"
                ref={expandedReviewCloseRef}
                className="surface-low ui-heading border-surface inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full transition-opacity hover:opacity-80"
                aria-label="Close full review"
                onClick={closeExpandedReview}
              >
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>
            <p
              className="ui-accent mb-4 flex gap-1"
              aria-label={`${expandedReview.stars} out of 5 stars`}
            >
              {Array.from({ length: 5 }, (_, starIndex) => (
                <span key={starIndex} aria-hidden="true">
                  {starIndex < expandedReview.stars ? "★" : "☆"}
                </span>
              ))}
            </p>
            <p className="whitespace-pre-wrap break-words text-body-md ui-copy">
              “{expandedReview.message}”
            </p>
          </section>
        </div>
      )}

      {modalOpen && (
        <div
          className="fixed inset-0 z-[60] grid place-items-center overflow-y-auto bg-[color-mix(in_srgb,var(--heading)_55%,transparent)] p-4 backdrop-blur-sm"
          onMouseDown={(event) => {
            if (
              event.target === event.currentTarget &&
              !submitting &&
              !uploadingImage
            ) {
              setModalOpen(false);
            }
          }}
        >
          <section
            role="dialog"
            aria-modal="true"
            aria-labelledby="review-form-heading"
            className="surface-lowest my-auto max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-surface p-5 shadow-2xl sm:p-8"
          >
            <div className="mb-6 flex items-start justify-between gap-4">
              <div>
                <p className="text-label-md uppercase tracking-[0.16em] ui-accent">
                  Your voice matters
                </p>
                <h2
                  id="review-form-heading"
                  className="text-headline-md mt-1 ui-heading"
                >
                  {editMode ? "Update Your Review" : "Add Your Review"}
                </h2>
              </div>
              <button
                type="button"
                className="surface-low ui-heading border-surface inline-flex h-10 w-10 items-center justify-center rounded-full transition-opacity hover:opacity-80"
                aria-label="Close review form"
                disabled={submitting || uploadingImage}
                onClick={() => {
                  if (submitting || uploadingImage) return;
                  clearImagePreview();
                  setModalOpen(false);
                }}
              >
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>
            <form
              className="grid grid-cols-1 gap-4 sm:grid-cols-2"
              onSubmit={submitReview}
            >
              <label className="block text-sm font-medium ui-heading">
                Name *
                <input
                  required
                  minLength={2}
                  maxLength={100}
                  autoComplete="name"
                  className="ghost-input mt-1"
                  value={draft.name}
                  onChange={(event) =>
                    setDraft({ ...draft, name: event.target.value })
                  }
                />
              </label>
              <label className="block text-sm font-medium ui-heading">
                Email address *
                <input
                  type="email"
                  required
                  readOnly={editMode}
                  maxLength={254}
                  autoComplete="email"
                  className="ghost-input mt-1"
                  value={draft.email}
                  onChange={(event) => {
                    setDraft({ ...draft, email: event.target.value });
                  }}
                  onBlur={() => void requestExistingReview()}
                  aria-describedby="review-email-note"
                />
                <span
                  id="review-email-note"
                  className="mt-1 block text-xs ui-muted"
                >
                  Your email will not be displayed publicly.
                </span>
              </label>
              <fieldset>
                <legend className="text-sm font-medium ui-heading">
                  Rating *{" "}
                  {draft.stars && (
                    <span className="font-normal ui-muted">
                      {draft.stars}/5
                    </span>
                  )}
                </legend>
                <div
                  className="mt-2 flex items-center gap-1"
                  role="radiogroup"
                  aria-label="Choose a rating from 1 to 5 stars"
                  onMouseLeave={() => setHoveredRating(0)}
                >
                  {[1, 2, 3, 4, 5].map((rating) => {
                    const highlighted =
                      rating <= (hoveredRating || Number(draft.stars));
                    return (
                      <button
                        key={rating}
                        type="button"
                        role="radio"
                        aria-checked={Number(draft.stars) === rating}
                        aria-label={`${rating} ${rating === 1 ? "star" : "stars"}`}
                        className={`rounded-md p-1 transition duration-150 hover:scale-110 ${
                          highlighted
                            ? "ui-accent"
                            : "ui-muted opacity-60"
                        }`}
                        onMouseEnter={() => setHoveredRating(rating)}
                        onFocus={() => setHoveredRating(rating)}
                        onBlur={() => setHoveredRating(0)}
                        onClick={() =>
                          setDraft((current) => ({
                            ...current,
                            stars: String(rating),
                          }))
                        }
                      >
                        <Star
                          size={30}
                          strokeWidth={1.8}
                          fill={highlighted ? "currentColor" : "none"}
                          aria-hidden="true"
                        />
                      </button>
                    );
                  })}
                </div>
              </fieldset>
              <div className="min-w-0">
                <span className="text-sm font-medium ui-heading">
                  Photo (optional)
                </span>
                <input
                  ref={imageInputRef}
                  type="file"
                  accept="image/jpeg,image/png,image/webp,.jpg,.jpeg,.png,.webp"
                  className="sr-only"
                  aria-label="Choose a JPG, PNG, or WEBP photo"
                  onChange={(event) =>
                    void uploadReviewImage(event.target.files?.[0])
                  }
                />
                {previewUrl || draft.image ? (
                  <div className="surface-low border-surface mt-2 flex flex-col gap-3 rounded-xl p-3 sm:flex-row sm:items-center">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={previewUrl || draft.image}
                      alt="Review photo preview"
                      className="h-24 w-full rounded-lg object-cover sm:w-28"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="font-semibold ui-heading">
                        {uploadingImage
                          ? "Uploading your photo…"
                          : "Photo ready"}
                      </p>
                      <p className="mt-1 text-sm ui-muted">
                        {uploadingImage
                          ? "Please wait while it uploads securely."
                          : "Your photo will be included with your review."}
                      </p>
                      {uploadingImage && (
                        <div
                          className="surface-container mt-2 h-1.5 overflow-hidden rounded-full"
                          role="status"
                          aria-label="Uploading photo"
                        >
                          <div className="h-full w-1/2 animate-pulse rounded-full bg-[var(--heading)]" />
                        </div>
                      )}
                    </div>
                    <div className="flex shrink-0 gap-2">
                      <button
                        type="button"
                        className="btn btn-outline"
                        disabled={uploadingImage}
                        onClick={() => imageInputRef.current?.click()}
                      >
                        Change
                      </button>
                      <button
                        type="button"
                        className="btn btn-outline"
                        disabled={uploadingImage}
                        onClick={removeReviewImage}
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
                    className={`border-surface mt-2 flex min-h-32 cursor-pointer flex-col items-center justify-center rounded-xl border border-dashed px-4 py-6 text-center transition-colors ${
                      draggingImage
                        ? "surface-container"
                        : "surface-lowest hover:opacity-90"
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
                      if (!uploadingImage) setDraggingImage(true);
                    }}
                    onDragLeave={() => setDraggingImage(false)}
                    onDrop={handleImageDrop}
                  >
                    {uploadingImage ? (
                      <LoaderCircle
                        className="ui-accent mb-2 animate-spin"
                        size={28}
                        aria-hidden="true"
                      />
                    ) : (
                      <span className="ui-accent mb-2 inline-flex h-11 w-11 items-center justify-center rounded-full card-therapy">
                        {draggingImage ? (
                          <ImagePlus size={22} aria-hidden="true" />
                        ) : (
                          <UploadCloud size={22} aria-hidden="true" />
                        )}
                      </span>
                    )}
                    <span className="font-semibold ui-heading">
                      {uploadingImage
                        ? "Uploading photo…"
                        : "Upload Your Photo"}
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
                  <div
                    className="form-error mt-2 flex flex-wrap items-center justify-between gap-2"
                    role="alert"
                  >
                    <span>{uploadError}</span>
                    {selectedImageFile && (
                      <button
                        type="button"
                        className="font-semibold underline underline-offset-2"
                        disabled={uploadingImage}
                        onClick={() =>
                          void uploadReviewImage(selectedImageFile)
                        }
                      >
                        Retry upload
                      </button>
                    )}
                  </div>
                )}
              </div>
              <label className="block text-sm font-medium ui-heading sm:col-span-2">
                Your review
                <textarea
                  maxLength={2000}
                  rows={4}
                  className="ghost-input mt-1"
                  value={draft.message}
                  onChange={(event) =>
                    setDraft({ ...draft, message: event.target.value })
                  }
                />
              </label>
              {submitSuccess && (
                <p
                  className="card card-assessment text-sm ui-copy sm:col-span-2"
                  role="status"
                >
                  {submitSuccess}
                </p>
              )}
              {submitError && (
                <p
                  className="form-error sm:col-span-2"
                  role="alert"
                >
                  {submitError}
                </p>
              )}
              <div className="flex justify-end gap-3 pt-2 sm:col-span-2">
                <button
                  type="button"
                  className="btn btn-outline"
                  disabled={submitting || uploadingImage}
                  onClick={() => {
                    clearImagePreview();
                    setModalOpen(false);
                  }}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="btn btn-primary"
                  disabled={submitting || uploadingImage}
                >
                  {uploadingImage
                    ? "Uploading photo…"
                    : submitting
                      ? "Submitting…"
                      : editMode
                        ? "Update Review"
                        : "Submit Review"}
                </button>
              </div>
            </form>
          </section>
        </div>
      )}
    </div>
  );
}
