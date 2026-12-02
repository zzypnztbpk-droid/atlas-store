import Link from 'next/link';

export default function Catalog() {
  return (
    <div>
      <header className="header">
        <div className="logo">ATLAS</div>
        <div className="tagline">ИНСТРУМЕНТЫ • ОБОРУДОВАНИЕ • ТЕХНИКА</div>
        <nav className="nav">
          <Link href="/">Главная</Link>
          <Link href="/catalog">Каталог</Link>
          <Link href="/about">О магазине</Link>
          <Link href="/contacts">Контакты</Link>
        </nav>
      </header>
      <main style={{ padding: '40px' }}>
        <h1 style={{ fontSize: '32px', marginBottom: '30px', textAlign: 'center' }}>Каталог</h1>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '20px' }}>
          <CategoryCard title="Электроинструменты" desc="Дрели, УШМ, шуруповёрты, пилы, перфораторы" href="/catalog/tools" />
          <CategoryCard title="Оборудование" desc="Сварочное, компрессоры, генераторы, станки" href="/catalog/equipment" />
          <CategoryCard title="Техника" desc="Садовые, строительные машины, спецтехника" href="/catalog/machinery" />
        </div>
      </main>
    </div>
  );
}

function CategoryCard({ title, desc, href }) {
  return (
    <Link href={href} style={{
      display: 'block',
      background: '#111',
      border: '1px solid #333',
      padding: '30px',
      textDecoration: 'none',
      color: '#fff'
    }}>
      <h2 style={{ fontSize: '22px', marginBottom: '10px', color: '#E43530' }}>{title}</h2>
      <p style={{ color: '#aaa' }}>{desc}</p>
    </Link>
  );
}