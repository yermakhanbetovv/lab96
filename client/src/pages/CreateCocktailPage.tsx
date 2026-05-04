import { ChangeEvent, FormEvent, useState } from 'react';
import { Ingredient } from '../types';

interface Props {
  onSubmit: (payload: { name: string; recipe: string; image: string; ingredients: Ingredient[] }) => Promise<void>;
}

export function CreateCocktailPage({ onSubmit }: Props) {
  const [name, setName] = useState('');
  const [recipe, setRecipe] = useState('');
  const [image, setImage] = useState('');
  const [ingredients, setIngredients] = useState<Ingredient[]>([{ name: '', amount: '' }]);
  const [submitted, setSubmitted] = useState(false);

  const onImageUpload = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    setImage(URL.createObjectURL(file));
  };

  const addIngredient = () => setIngredients((prev) => [...prev, { name: '', amount: '' }]);
  const removeIngredient = (index: number) => setIngredients((prev) => prev.filter((_, idx) => idx !== index));

  const updateIngredient = (index: number, key: keyof Ingredient, value: string) => {
    setIngredients((prev) => prev.map((item, idx) => (idx === index ? { ...item, [key]: value } : item)));
  };

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    await onSubmit({ name, recipe, image, ingredients: ingredients.filter((it) => it.name && it.amount) });
    setSubmitted(true);
  };

  if (submitted) return <p className="notice">Ваш коктейль находится на рассмотрении модератора.</p>;

  return (
    <form className="card" onSubmit={handleSubmit}>
      <h2>Новый коктейль</h2>
      <label>Название<input value={name} onChange={(e) => setName(e.target.value)} required /></label>
      <label>Рецепт<textarea value={recipe} onChange={(e) => setRecipe(e.target.value)} rows={5} required /></label>
      <label>Фото<input type="file" accept="image/*" onChange={onImageUpload} /></label>

      <div className="ingredients-block">
        <div className="row-between"><h3>Ингредиенты</h3><button type="button" onClick={addIngredient}>Add ingredient</button></div>
        {ingredients.map((ingredient, idx) => (
          <div className="ingredient-row" key={idx}>
            <input placeholder="Название" value={ingredient.name} onChange={(e) => updateIngredient(idx, 'name', e.target.value)} />
            <input placeholder="Кол-во" value={ingredient.amount} onChange={(e) => updateIngredient(idx, 'amount', e.target.value)} />
            <button type="button" className="icon-btn" onClick={() => removeIngredient(idx)}>X</button>
          </div>
        ))}
      </div>
      <button type="submit">Отправить</button>
    </form>
  );
}
