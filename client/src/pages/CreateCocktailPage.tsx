import { FormEvent, useState } from 'react';
import { createCocktail } from '../api/cocktails';

export default function CreateCocktailPage(){
const [title,setTitle]=useState(''); const [recipe,setRecipe]=useState(''); const [image,setImage]=useState<File|null>(null); const [ingredients,setIngredients]=useState([{name:'',amount:''}]); const [msg,setMsg]=useState('');
const change=(i:number,key:'name'|'amount',value:string)=>setIngredients(prev=>prev.map((it,idx)=>idx===i?{...it,[key]:value}:it));
const submit=async(e:FormEvent)=>{e.preventDefault(); const fd=new FormData(); fd.append('title',title); fd.append('recipe',recipe); if(image) fd.append('image',image); fd.append('ingredients',JSON.stringify(ingredients)); await createCocktail(fd); setMsg('Submitted for moderation');};
return <form className='form' onSubmit={submit}><h2>Create Cocktail</h2>{msg&&<p>{msg}</p>}<input value={title} onChange={e=>setTitle(e.target.value)} placeholder='name' required/><textarea value={recipe} onChange={e=>setRecipe(e.target.value)} placeholder='recipe' required/>{ingredients.map((ing,i)=><div className='row' key={i}><input value={ing.name} placeholder='ingredient' onChange={e=>change(i,'name',e.target.value)} required/><input value={ing.amount} placeholder='amount' onChange={e=>change(i,'amount',e.target.value)} required/><button type='button' onClick={()=>setIngredients(prev=>prev.filter((_,idx)=>idx!==i))}>Remove</button></div>)}<button type='button' onClick={()=>setIngredients(prev=>[...prev,{name:'',amount:''}])}>Add ingredient</button><input type='file' accept='image/*' onChange={e=>setImage(e.target.files?.[0]||null)}/><button>Create</button></form>;
}
