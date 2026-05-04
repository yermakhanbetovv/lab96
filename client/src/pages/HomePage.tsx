import { useEffect, useState } from 'react';
import { getPublishedCocktails } from '../api/cocktails';
import { Cocktail } from '../types/models';
import CocktailCard from '../components/CocktailCard';

export default function HomePage(){ const [items,setItems]=useState<Cocktail[]>([]); const [loading,setLoading]=useState(true); const [error,setError]=useState('');
useEffect(()=>{getPublishedCocktails().then(setItems).catch(()=>setError('Failed to load')).finally(()=>setLoading(false));},[]);
if(loading) return <p className='state'>Loading...</p>; if(error) return <p className='error'>{error}</p>;
return <div className='grid'>{items.map(c=><CocktailCard key={c.id} cocktail={c}/>)}</div>; }
