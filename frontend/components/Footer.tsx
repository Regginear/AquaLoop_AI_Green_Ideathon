import Link from 'next/link';

export default function Footer() {
  const links = [
    { href: '#', label: 'Documentation' },
    { href: '#', label: 'API' },
    { href: '#', label: 'Contact' },
    { href: '#', label: 'Privacy' },
    { href: '#', label: 'Terms' },
  ];
  return (
    <footer className="border-t border-white/5 py-10 bg-black/40">
      <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <p className="text-lg font-semibold text-cyan-200">AquaLoop</p>
          <p className="text-sm text-slate-400">AI Water Intelligence for Sustainable Data Centers.</p>
        </div>
        <div className="flex gap-4 text-sm text-slate-300">
          {links.map((l) => (
            <Link key={l.label} href={l.href} className="hover:text-white">{l.label}</Link>
          ))}
        </div>
      </div>
    </footer>
  );
}
