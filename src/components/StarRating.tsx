import { Star } from 'lucide-react'

interface StarRatingProps {
  rating: number
  maxStars?: number
  size?: number
  showLabel?: boolean
}

const StarRating = ({ rating, maxStars = 5, size = 14, showLabel = true }: StarRatingProps) => {
  return (
    <div className="flex items-center gap-1">
      {Array.from({ length: maxStars }).map((_, i) => (
        <Star
          key={i}
          size={size}
          fill={i < Math.floor(rating) ? '#D4AF37' : 'none'}
          color="#D4AF37"
          strokeWidth={1.5}
        />
      ))}
      {showLabel && (
        <span className="text-sm font-semibold text-navy ml-1">
          {rating.toFixed(1)}
        </span>
      )}
    </div>
  )
}

export default StarRating
