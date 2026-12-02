import './globals.css';

export const metadata = {
  title: 'ATLAS — Инструменты, оборудование, техника',
  description: 'Розничный онлайн-магазин электроинструментов, оборудования и техники',
};

export default function RootLayout({ children }) {
  return (
    <html lang="ru">
      <body>{children}</body>
    </html>
  );
}