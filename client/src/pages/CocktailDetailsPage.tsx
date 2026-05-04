import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { getCocktail, rateCocktail } from '../api/cocktails';
import { Cocktail } from '../types/models';

export default function CocktailDetailsPage(){ const {id=''}=useParams(); const [data,setData]=useState<Cocktail|null>(null); const [loading,setLoading]=useState(true); const [error,setError]=useState('');
const load=()=>getCocktail(id).then(setData).catch(()=>setError('Failed to load')).finally(()=>setLoading(false));
useEffect(()=>{load();},[id]);
if(loading) return <p className='state'>Loading...</p>; if(error||!data) return <p className='error'>{error||'Not found'}</p>;
const vote=async(value:number)=>{await rateCocktail(data.id,value); load();};
return <div className='details'>{data.image&&<img src={`${import.meta.env.VITE_API_BASE_URL}/${data.image}`} alt={data.title}/>}<h2>{data.title}</h2><p>{data.recipe}</p><ul>{data.ingredients.map((i,idx)=><li key={idx}>{i.name} - {i.amount}</li>)}</ul><p>⭐ {(data.averageRating||0).toFixed(1)} ({data.ratingsCount||0})</p><div>{[1,2,3,4,5].map(n=><button key={n} onClick={()=>vote(n)}>{n}</button>)}</div></div>;
}
