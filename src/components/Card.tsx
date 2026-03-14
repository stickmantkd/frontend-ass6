import Image from "next/image"
import { Rating } from "@mui/material"

export default function Card({
  venueName,
  imgSrc,
  rating,
  onRatingChange
}: {
  venueName: string
  imgSrc: string
  rating: number
  onRatingChange: (value: number) => void
}) {
  return (
    <div className="w-[250px] rounded-lg shadow-lg bg-white hover:shadow-2xl hover:bg-neutral-200 transition-all duration-300 overflow-hidden">
      <div className="w-full h-[140px] relative">
        <Image src={imgSrc} alt={venueName} fill className="object-contain" />
      </div>
      <div className="p-3 text-center">
        <h2 className="text-base font-semibold text-gray-800">{venueName}</h2>
        <p className="text-gray-600 text-sm">Perfect venue for your event</p>
        <Rating
          id={`${venueName} Rating`}
          name={`${venueName} Rating`}
          data-testid={`${venueName} Rating`}
          value={rating}
          onChange={(_, newValue) => onRatingChange(newValue ?? 0)}
        />
      </div>
    </div>
  )
}
