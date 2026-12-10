import Link from 'next/link';
import './globals.css';

export const metadata = { title: 'Inventaris UKM Olahraga' };

export default function Layout({ children }) {
  return (
    <html lang="id">
      <body>
        <nav><Link href="/">Inventaris</Link> <Link href="/referensi">Referensi Alat</Link></nav>
        <main>{children}</main>
      </body>
    </html>
  );
}
