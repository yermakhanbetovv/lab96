import { ReactNode } from 'react';
import { User } from '../types';

interface LayoutProps {
  user: User;
  currentPage: string;
  onNavigate: (page: string) => void;
  children: ReactNode;
}

export function Layout({ user, currentPage, onNavigate, children }: LayoutProps) {
  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="logo">Cocktail Builder</div>
        <nav className="nav-links">
          <button className={currentPage === 'all' ? 'active' : ''} onClick={() => onNavigate('all')}>Все коктейли</button>
          <button className={currentPage === 'my' ? 'active' : ''} onClick={() => onNavigate('my')}>Мои коктейли</button>
          <button className={currentPage === 'create' ? 'active' : ''} onClick={() => onNavigate('create')}>Создать</button>
          {user.role === 'admin' && <button className={currentPage === 'admin' ? 'active' : ''} onClick={() => onNavigate('admin')}>Admin</button>}
        </nav>
        <div className="profile-block">
          <img src={user.avatar} alt={user.displayName} />
          <span>{user.displayName}</span>
        </div>
      </header>
      <main className="content">{children}</main>
    </div>
  );
}
