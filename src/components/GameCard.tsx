import { GameListItem } from '@/types'
import { Link } from 'react-router-dom'

interface Props {
  game: GameListItem
}

export default function GameCard({ game }: Props) {
  return (
    <Link to={`/games/${game.id}`} className="card">
      {game.image_url ? (
        <img
          src={game.image_url}
          alt={game.title}
          className="w-full h-48 object-cover"
        />
      ) : (
        <div className="h-48 bg-gray-200 border-2 border-dashed rounded-t-lg flex items-center justify-center">
          <span className="text-gray-500">No Image</span>
        </div>
      )}
      <div className="card-content">
        <h3 className="font-semibold text-lg mb-2">{game.title}</h3>
        {game.short_description && (
          <p className="text-secondary line-clamp-2 mb-3">
            {game.short_description}
          </p>
        )}
        <div className="flex justify-between items-center">
          <span className="text-xl font-bold text-success-color">${game.price}</span>
          {game.original_price && game.original_price > game.price && (
            <span className="text-light line-through">
              ${game.original_price}
            </span>
          )}
        </div>
      </div>
    </Link>
  )
}
