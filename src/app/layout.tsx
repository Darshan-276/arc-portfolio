import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = { title:'A.R.C. — Darshan Deshmukh', description:'A personal engineering interface by Darshan Deshmukh.' };
export default function RootLayout({children}:{children:React.ReactNode}) { return <html lang="en"><body>{children}</body></html>; }
