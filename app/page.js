import Link from 'next/link';

export default function Home() {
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
      <main style={{ padding: '40px', textAlign: 'center' }}>
        <h1 style={{ fontSize: '36px', marginBottom: '20px' }}>Розничный онлайн-магазин ATLAS</h1>
        <p style={{ fontSize: '18px', color: '#ccc', marginBottom: '40px' }}>
          Электроинструменты, оборудование и техника с доставкой по Казахстану
        </p>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '30px', flexWrap: 'wrap' }}>
          <CategoryCard title="Электроинструменты" href="/catalog/tools" />
          <CategoryCard title="Оборудование" href="/catalog/equipment" />
          <CategoryCard title="Техника" href="/catalog/machinery" />
        </div>
      </main>
    </div>
  );
}

function CategoryCard({ title, href }) {
  return (
    <Link href={href} style={{
      display: 'block',
      background: '#111',
      border: '2px solid #E43530',
      padding: '40px 60px',
      textDecoration: 'none',
      color: '#fff',
      fontSize: '24px',
      fontWeight: 'bold',
      minWidth: '200px'
    }}>
      {title}
    </Link>
  );
}