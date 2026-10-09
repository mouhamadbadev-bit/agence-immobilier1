
import { Button } from '../ui/Button';
import { VirtualTourPlayer } from './VirtualTourPlayer';

export default function HeroBanne() {
  return (
    <section className="relative pt-12 pb-20 px-8 overflow-hidden bg-linear-to-b from-[#061510] to-[#040e0a]">
      {/* Éléments décoratifs de fond */}
      <div className="absolute top-0 left-0 text-amber-500/5 text-9xl font-serif select-none pointer-events-none">🦁</div>
      <div className="absolute top-0 right-0 text-amber-500/5 text-9xl font-serif select-none pointer-events-none">🦁</div>
      
      <div className="max-w-7xl mx-auto text-center mb-12">
        <span className="text-xs uppercase tracking-widest text-amber-400 font-semibold mb-3 block">
          BIENVENUE CHEZ IMMO PRESTIGE
        </span>
        <h1 className="text-4xl md:text-6xl font-serif text-neutral-100 max-w-3xl mx-auto mb-6 leading-tight">
          Vivez l'immobilier d'exception
        </h1>
        <p className="text-neutral-300 text-base md:text-lg max-w-xl mx-auto mb-8 font-light">
          Trouvez la propriété d'architecte de vos rêves parmi nos exclusivités.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4">
          <Button variant="gold">Découvrir nos exclusivités</Button>
          <Button variant="outline">Demander une consultation</Button>
        </div>
      </div>

      <VirtualTourPlayer />
    </section>
  );
}