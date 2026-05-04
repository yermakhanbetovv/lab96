import api from './client';
import { Cocktail } from '../types/models';

export const getPublishedCocktails = async () => (await api.get<Cocktail[]>('/cocktails')).data;
export const getCocktail = async (id: string) => (await api.get<Cocktail>(`/cocktails/${id}`)).data;
export const getMyCocktails = async () => (await api.get<Cocktail[]>('/cocktails/my')).data;
export const getAdminCocktails = async () => (await api.get<Cocktail[]>('/cocktails/admin')).data;
export const createCocktail = async (form: FormData) => (await api.post('/cocktails', form)).data;
export const publishCocktail = async (id: number) => (await api.patch(`/cocktails/${id}/publish`)).data;
export const deleteCocktail = async (id: number) => (await api.delete(`/cocktails/${id}`)).data;
export const rateCocktail = async (id: number, value: number) => (await api.post(`/cocktails/${id}/rate`, { value })).data;
