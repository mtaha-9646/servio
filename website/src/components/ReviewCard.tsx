import RatingStars from './RatingStars';

export interface Review {
  id: string;
  author: string;
  avatar: string;
  rating: number;
  date: string;
  text: string;
}

interface ReviewCardProps {
  review: Review;
}

export default function ReviewCard({ review }: ReviewCardProps) {
  return (
    <article className="bg-white rounded-3xl p-5 shadow-clay-sm">
      <div className="flex items-start gap-3 mb-3">
        <div
          className="w-10 h-10 rounded-2xl flex-shrink-0 flex items-center justify-center text-white font-bold text-sm shadow-clay-sm"
          style={{ background: `hsl(${review.author.charCodeAt(0) * 7 % 360}, 65%, 60%)` }}
        >
          {review.author.charAt(0).toUpperCase()}
        </div>
        <div className="flex-1 min-w-0">
          <p className="font-semibold text-gray-900 text-sm">{review.author}</p>
          <div className="flex items-center justify-between">
            <RatingStars rating={review.rating} size={12} showNumber={false} />
            <span className="text-xs text-gray-400">{review.date}</span>
          </div>
        </div>
      </div>
      <p className="text-sm text-gray-600 leading-relaxed">{review.text}</p>
    </article>
  );
}
