import  { useState } from 'react';
import { type ServiceItem } from '../../types/property';
import { Button } from '../ui/Button';

const SERVICES_DATA: ServiceItem[] = [
  { 
    id: '1', 
    title: 'Achat', 
    description: 'Trouvez la propriété de vos rêves parmi nos exclusivités vérifiées.',
    details: 'Notre service d’achat vous offre un accompagnement juridique, financier et technique de A à Z. Nous sélectionnons uniquement des biens exclusifs répondant aux normes les plus strictes de l’architecture moderne à Dakar.'
  },
  { 
    id: '2', 
    title: 'Location', 
    description: 'Sélection de biens haut standing pour un séjour confortable.',
    details: 'Profitez d’un portefeuille d’appartements et villas meublés ou vides de grand standing, situés dans les quartiers les plus prisés, prêts à vous accueillir.'
  },
  { 
    id: '3', 
    title: 'Gestion', 
    description: 'Confiez-nous la gestion de votre patrimoine en toute sérénité.',
    details: 'Nous prenons en charge l’intégralité de la gestion locative : recherche de preneurs solvables, quittances, maintenance technique et reddition des comptes.'
  },
  { 
    id: '4', 
    title: 'Conseil', 
    description: 'Bénéficiez d’un accompagnement d’expert pour investir au mieux.',
    details: 'Maximisez la rentabilité de vos investissements immobiliers grâce à l’expertise de nos analystes de marché et de nos conseillers fiscaux spécialisés.'
  }
];

export function ServiceCard() {
  const [activeService, setActiveService] = useState<ServiceItem | null>(null);

  return (
    <section id="services" className="py-20 px-8 max-w-7xl mx-auto">
      <h2 className="text-2xl md:text-3xl font-serif text-neutral-100 mb-8">
        Un accompagnement sur mesure
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {SERVICES_DATA.map((service) => (
          <div key={service.id} className="p-6 bg-neutral-900/80 border border-amber-500/20 rounded-2xl backdrop-blur-md flex flex-col justify-between hover:border-amber-400/50 transition-colors">
            <div>
              <h3 className="text-lg font-serif text-amber-300 mb-2">{service.title}</h3>
              <p className="text-xs text-neutral-400 leading-relaxed mb-6">{service.description}</p>
            </div>
            <button 
              onClick={() => setActiveService(service)}
              className="text-xs text-amber-400 font-medium hover:underline flex items-center gap-1 cursor-pointer text-left"
            >
              En savoir plus →
            </button>
          </div>
        ))}
      </div>

      {/* Fenêtre modale des détails d'un service */}
      {activeService && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-neutral-900 border border-amber-500/40 rounded-3xl max-w-md w-full p-6 relative shadow-2xl">
            <button 
              onClick={() => setActiveService(null)}
              className="absolute top-4 right-4 text-neutral-400 hover:text-white text-lg font-bold w-8 h-8 rounded-full bg-neutral-800 flex items-center justify-center cursor-pointer"
            >
              ✕
            </button>
            <h3 className="text-2xl font-serif text-amber-300 mb-4">Service : {activeService.title}</h3>
            <p className="text-neutral-300 text-sm mb-6 leading-relaxed">{activeService.details}</p>
            <Button variant="primary" className="w-full" onClick={() => setActiveService(null)}>
              Fermer
            </Button>
          </div>
        </div>
      )}
    </section>
  );
}