import { Link } from 'react-router-dom';
import { Cocktail } from '../types/models';

export default function CocktailCard({ cocktail }: { cocktail: Cocktail }) {
  const votes = cocktail.ratings?.length ?? cocktail.ratingsCount ?? 0;
  const avg = cocktail.averageRating ?? (votes ? cocktail.ratings.reduce((s, r) => s + r.value, 0) / votes : 0);
  return <Link className="card" to={`/cocktail/${cocktail.id}`}>
    {cocktail.image && <img src={`${import.meta.env.VITE_API_BASE_URL}/${cocktail.image}`} alt={cocktail.title} />}
    <h3>{cocktail.title}</h3>
    <p>⭐ {avg.toFixed(1)} ({votes} votes)</p>
  </Link>;
}
