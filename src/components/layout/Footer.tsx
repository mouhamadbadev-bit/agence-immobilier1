

export function Footer() {
  return (
    <footer className="w-full bg-[#030c08] border-t border-amber-500/10 py-12 px-8 text-neutral-400 text-sm">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
        <div>
          <div className="flex items-center gap-2 mb-4">
            <span className="text-xl">🦁</span>
            <span className="font-serif tracking-widest text-amber-400 font-bold">IMMO PRESTIGE</span>
          </div>
          <p className="text-xs text-neutral-400 leading-relaxed">
            Vivez nos accompagnements d'architecte de vos rêves parmi nos exclusivités.
          </p>
        </div>
        <div>
          <h4 className="text-amber-200 font-medium mb-3">Navigation</h4>
          <ul className="space-y-2 text-xs">
            <li><a href="#accueil" className="hover:text-amber-400">Accueil</a></li>
            <li><a href="#apropos" className="hover:text-amber-400">À propos</a></li>
            <li><a href="#biens" className="hover:text-amber-400">Biens</a></li>
            <li><a href="#blog" className="hover:text-amber-400">Blog</a></li>
          </ul>
        </div>
        <div>
          <h4 className="text-amber-200 font-medium mb-3">Légal</h4>
          <ul className="space-y-2 text-xs">
            <li><a href="#mentions" className="hover:text-amber-400">Mentions légales</a></li>
            <li><a href="#confidentialite" className="hover:text-amber-400">Politique de confidentialité</a></li>
          </ul>
        </div>
        <div>
          <h4 className="text-amber-200 font-medium mb-3">Contact</h4>
          <p className="text-xs">Dakar, Sénégal</p>
        </div>
      </div>
      <div className="max-w-7xl mx-auto pt-6 border-t border-neutral-800 text-center text-xs text-neutral-500">
        © {new Date().getFullYear()} Immo Prestige, l'excellence immobilière. Tous droits réservés.
      </div>
    </footer>
  );
}