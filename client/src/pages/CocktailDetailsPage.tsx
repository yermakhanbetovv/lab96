import { Cocktail, User } from '../types';

interface Props {
  cocktail: Cocktail;
  user: User;
  onRate: (value: 1 | 2 | 3 | 4 | 5) => void;
}

export function CocktailDetailsPage({ cocktail, user, onRate }: Props) {
  const userRating = cocktail.ratings.find((item) => item.userId === user.id)?.value;
  const totalVotes = cocktail.ratings.length;
  const average = totalVotes ? cocktail.ratings.reduce((sum, item) => sum + item.value, 0) / totalVotes : 0;

  return (
    <section className="card details">
      <img src={cocktail.image} alt={cocktail.name} className="detail-image" />
      <h2>{cocktail.name}</h2>
      <h3>Состав</h3>
      <ul>{cocktail.ingredients.map((item) => <li key={`${item.name}-${item.amount}`}>{item.name} — {item.amount}</li>)}</ul>
      <h3>Рецепт</h3>
      <p>{cocktail.recipe}</p>
      <div className="rating-block">
        {[1, 2, 3, 4, 5].map((star) => (
          <button key={star} className={userRating === star ? 'star active' : 'star'} onClick={() => onRate(star as 1 | 2 | 3 | 4 | 5)}>★</button>
        ))}
        <span>Голосов: {totalVotes} · Средний балл: {average.toFixed(1)}</span>
      </div>
    </section>
  );
}
