'use client';

import Link from 'next/link';

export default function Navbar() {
  return (
    <nav className="flex gap-4 p-4 border-b">
      <Link href="/">Products</Link>
      <Link href="/favorites">Favorites</Link>
    </nav>
  );
}
