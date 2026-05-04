import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  return (
    <nav className="nav">
      <Link to="/" className="brand">Cocktails</Link>
      <div className="nav-links">
        {user && <NavLink to="/create">Create</NavLink>}
        {user && <NavLink to="/my-cocktails">My Cocktails</NavLink>}
        {user?.role === 'admin' && <NavLink to="/admin">Admin</NavLink>}
      </div>
      <div>
        {user ? (
          <div className="user-box">
            {user.avatar && <img className="avatar" src={`${import.meta.env.VITE_API_BASE_URL}/${user.avatar}`} alt={user.displayName} />}
            <span>{user.displayName}</span>
            <button onClick={async () => { await logout(); navigate('/login'); }}>Logout</button>
          </div>
        ) : (
          <>
            <NavLink to="/login">Login</NavLink> <NavLink to="/register">Register</NavLink>
          </>
        )}
      </div>
    </nav>
  );
}
