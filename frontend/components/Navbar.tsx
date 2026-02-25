'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';

const links = [
  { href: '/', label: 'Home' },
  { href: '/scenario-builder', label: 'Scenario Builder' },
  { href: '/analysis', label: 'AI Analysis' },
  { href: '/simulation-lab', label: 'Simulation Lab' },
  { href: '/dashboard', label: 'Dashboard' },
];

export default function Navbar() {
  const path = usePathname();
  return (
    <header className="sticky top-0 z-30 backdrop-blur bg-black/40 border-b border-white/10">
      <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
        <Link href="/" className="text-xl font-bold text-cyan-200 tracking-tight">AquaLoop</Link>
        <nav className="hidden md:flex gap-6 text-sm text-slate-200">
          {links.map((link) => (
            <Link key={link.href} href={link.href} className={`relative pb-1 ${path === link.href ? 'text-white' : 'text-slate-300'}`}>
              {link.label}
              {path === link.href && (
                <motion.span layoutId="nav-underline" className="absolute left-0 -bottom-1 h-[2px] w-full bg-cyan-400" />
              )}
            </Link>
          ))}
        </nav>
        <div className="flex gap-3 text-sm">
          <Link href="/login" className="btn-secondary rounded-full px-4 py-2">Log in</Link>
          <Link href="/signup" className="btn-primary rounded-full px-4 py-2">Start Simulation</Link>
        </div>
      </div>
    </header>
  );
}
