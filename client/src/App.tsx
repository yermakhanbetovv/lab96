import { useEffect, useMemo, useState } from 'react';
import { Layout } from './components/Layout';
import { CreateCocktailPage } from './pages/CreateCocktailPage';
import { CocktailDetailsPage } from './pages/CocktailDetailsPage';
import { mockApi } from './services/mockApi';
import { Cocktail, User } from './types';

type Page = 'all' | 'my' | 'create' | 'admin' | 'details';

export default function App() {
  const [user, setUser] = useState<User | null>(null);
  const [cocktails, setCocktails] = useState<Cocktail[]>([]);
  const [page, setPage] = useState<Page>('all');
  const [selectedId, setSelectedId] = useState<string | null>(null);

  useEffect(() => {
    const bootstrap = async () => {
      const currentUser = await mockApi.getCurrentUser();
      const allCocktails = await mockApi.getCocktails();
      setUser(currentUser);
      setCocktails(allCocktails);
    };
    void bootstrap();
  }, []);

  const selectedCocktail = useMemo(() => cocktails.find((item) => item.id === selectedId) ?? null, [cocktails, selectedId]);
  if (!user) return <p>Loading...</p>;

  const visiblePublished = cocktails.filter((item) => item.isPublished);
  const myCocktails = cocktails.filter((item) => item.authorId === user.id);
  const pendingCocktails = cocktails.filter((item) => !item.isPublished);

  return (
    <Layout user={user} currentPage={page} onNavigate={(next) => setPage(next as Page)}>
      {page === 'all' && (
        <section className="grid">
          {visiblePublished.map((cocktail) => (
            <article key={cocktail.id} className="card" onClick={() => { setSelectedId(cocktail.id); setPage('details'); }}>
              <img src={cocktail.image} alt={cocktail.name} className="card-image" />
              <h3>{cocktail.name}</h3>
            </article>
          ))}
        </section>
      )}

      {page === 'my' && (
        <section className="grid">
          {myCocktails.map((cocktail) => (
            <article key={cocktail.id} className="card">
              <h3>{cocktail.name}</h3>
              <p>Status: {cocktail.isPublished ? 'Published' : 'Pending'}</p>
            </article>
          ))}
        </section>
      )}

      {page === 'create' && (
        <CreateCocktailPage
          onSubmit={async (payload) => {
            const created = await mockApi.createCocktail({ ...payload, authorId: user.id });
            setCocktails((prev) => [created, ...prev]);
          }}
        />
      )}

      {page === 'details' && selectedCocktail && (
        <CocktailDetailsPage
          cocktail={selectedCocktail}
          user={user}
          onRate={async (value) => {
            const updated = await mockApi.rateCocktail(selectedCocktail.id, user.id, value);
            setCocktails((prev) => prev.map((item) => (item.id === updated.id ? updated : item)));
          }}
        />
      )}

      {page === 'admin' && user.role === 'admin' && (
        <section className="card">
          <h2>Admin Dashboard</h2>
          {pendingCocktails.map((cocktail) => (
            <div key={cocktail.id} className="admin-row">
              <span>{cocktail.name}</span>
              <div>
                <button onClick={async () => { await mockApi.publishCocktail(cocktail.id); setCocktails(await mockApi.getCocktails()); }}>Опубликовать</button>
                <button onClick={async () => { await mockApi.deleteCocktail(cocktail.id); setCocktails(await mockApi.getCocktails()); }}>Удалить</button>
              </div>
            </div>
          ))}
        </section>
      )}
    </Layout>
  );
}
