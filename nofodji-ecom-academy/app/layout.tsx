import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = { title: 'NOFODJI ECOM ACADEMY | Importer depuis la Chine', description: 'Apprenez à importer depuis la Chine vers toute l’Afrique francophone avec NOFODJI ECOM ACADEMY.' };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="fr"><body>{children}</body></html>; }
