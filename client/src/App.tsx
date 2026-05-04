import { Route, Routes } from 'react-router-dom';
import Navbar from './components/Navbar';
import LoginPage from './pages/LoginPage'; import RegisterPage from './pages/RegisterPage'; import HomePage from './pages/HomePage'; import CocktailDetailsPage from './pages/CocktailDetailsPage'; import CreateCocktailPage from './pages/CreateCocktailPage'; import MyCocktailsPage from './pages/MyCocktailsPage'; import AdminPage from './pages/AdminPage';
import PrivateRoute from './routes/PrivateRoute'; import AdminRoute from './routes/AdminRoute';

export default function App(){ return <><Navbar/><main className='container'><Routes><Route path='/' element={<HomePage/>}/><Route path='/login' element={<LoginPage/>}/><Route path='/register' element={<RegisterPage/>}/><Route path='/cocktail/:id' element={<PrivateRoute><CocktailDetailsPage/></PrivateRoute>}/><Route path='/create' element={<PrivateRoute><CreateCocktailPage/></PrivateRoute>}/><Route path='/my-cocktails' element={<PrivateRoute><MyCocktailsPage/></PrivateRoute>}/><Route path='/admin' element={<AdminRoute><AdminPage/></AdminRoute>}/></Routes></main></>; }
