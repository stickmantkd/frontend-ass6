'use client'

import { useReducer } from "react"
import Card from "./Card"

const venues = [
  { name: "The Bloom Pavilion", img: "/img/bloom.png" },
  { name: "Spark Space", img: "/img/spark.png" },
  { name: "The Grand Table", img: "/img/grand.png" }
]

export default function CardPanel() {
  const reducer = (
    state: Map<string, number>,
    action: { type: string; venue: string; rating?: number }
  ) => {
    const newState = new Map(state)
    if (action.type === "set" && action.rating !== undefined) {
      newState.set(action.venue, action.rating)
    }
    if (action.type === "remove") {
      newState.delete(action.venue)
    }
    return newState
  }

  const [ratings, dispatch] = useReducer(
    reducer,
    new Map(venues.map(v => [v.name, 0]))
  )

  return (
    <div>
      <div className="flex gap-6">
        {venues.map(v => (
          <Card
            key={v.name}
            venueName={v.name}
            imgSrc={v.img}
            rating={ratings.get(v.name) ?? 0}
            onRatingChange={val =>
              dispatch({ type: "set", venue: v.name, rating: val })
            }
          />
        ))}
      </div>
      <div className="mt-6">
        {Array.from(ratings.entries()).map(([venue, rating]) => (
          <div
            key={venue}
            data-testid={venue}
            onClick={() => dispatch({ type: "remove", venue })}
            className="cursor-pointer"
          >
            {venue} Rating : {rating}
          </div>
        ))}
      </div>
    </div>
  )
}
