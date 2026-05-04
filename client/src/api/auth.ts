import api from './client';
import { User } from '../types/models';

export const loginRequest = async (payload: { username?: string; email?: string; password: string }) => (await api.post<User>('/users/login', payload)).data;
export const registerRequest = async (form: FormData) => (await api.post<User>('/users/register', form)).data;
export const meRequest = async () => (await api.get<User>('/users/me')).data;
export const logoutRequest = async () => (await api.delete('/users/logout')).data;
