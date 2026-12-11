import { Star } from "lucide-react";
import { reviewService } from "@/server/modules/review/service";
import { formatDate } from "@/lib/format";

function Stars({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5" aria-label={`${rating} out of 5`}>
      {Array.from({ length: 5 }, (_, i) => (
        <Star
          key={i}
          className={i < rating ? "h-4 w-4 fill-brand text-brand" : "h-4 w-4 text-ink/15"}
          strokeWidth={1.5}
        />
      ))}
    </div>
  );
}

export async function ReviewsSection({
  targetType,
  targetId,
}: {
  targetType: "PARAGLIDING" | "SCHOOL" | "HOTEL";
  targetId: string;
}) {
  const { reviews, average, count } = await reviewService.listApproved(targetType, targetId);

  if (count === 0) return null;

  return (
    <div className="mt-14">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-ink/15 pb-5">
        <h2 className="text-xl font-semibold tracking-tight">Reviews</h2>
        {average !== null && (
          <div className="flex items-center gap-3">
            <span className="text-4xl font-semibold tabular-nums tracking-tight">{average.toFixed(1)}</span>
            <div>
              <Stars rating={Math.round(average)} />
              <p className="mono-label mt-1 text-muted">
                {count} review{count === 1 ? "" : "s"}
              </p>
            </div>
          </div>
        )}
      </div>
      <div className="divide-y divide-border">
        {reviews.map((review) => (
          <article key={review.id} className="py-6">
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-ink text-sm font-semibold text-white">
                  {review.user.name.charAt(0).toUpperCase()}
                </span>
                <div>
                  <p className="font-medium leading-tight">{review.user.name}</p>
                  <div className="mt-1">
                    <Stars rating={review.rating} />
                  </div>
                </div>
              </div>
              <p className="mono-label text-muted">{formatDate(review.createdAt)}</p>
            </div>
            {review.comment && <p className="mt-3 leading-relaxed text-ink/85">{review.comment}</p>}
          </article>
        ))}
      </div>
    </div>
  );
}
