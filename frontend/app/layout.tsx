import './globals.css';
import { ReactNode } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

export const metadata = {
  title: 'AquaLoop | AI Water Intelligence',
  description: 'Reduce freshwater use in data center cooling with AI.',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1 w-full max-w-6xl mx-auto px-4 pb-12">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
