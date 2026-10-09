import { Button } from '../ui/Button';

export function Navbar() {
  return (
    <header className="w-full py-6 px-8 flex items-center justify-between border-b border-amber-500/10 backdrop-blur-md sticky top-0 z-50 bg-[#061510]/80">
      <div className="flex items-center gap-3">
        <span className="text-2xl" role="img" aria-label="Lion Logo">🦁</span>
        <span className="font-serif tracking-widest text-amber-400 font-bold text-lg">IMMO PRESTIGE</span>
      </div>

      <nav className="hidden md:flex items-center gap-8 text-sm text-neutral-300">
        <a href="#accueil" className="text-amber-400 font-medium hover:text-amber-300 transition-colors">Accueil</a>
        <a href="#apropos" className="hover:text-amber-300 transition-colors">À propos de</a>
        <a href="#biens" className="hover:text-amber-300 transition-colors">Biens</a>
        <a href="#services" className="hover:text-amber-300 transition-colors">Services</a>
        <a href="#blog" className="hover:text-amber-300 transition-colors">Blog</a>
        <a href="#contact" className="hover:text-amber-300 transition-colors">Contact</a>
      </nav>

      <div className="flex items-center gap-6">
        <a href="#compte" className="text-sm text-neutral-300 hover:text-amber-400 transition-colors">Mon compte</a>
        <Button variant="gold" className="text-xs py-2.5 px-5">Planifiez une visite</Button>
      </div>
    </header>
  );
}