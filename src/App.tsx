import { useState } from 'react';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import  HeroBanne  from './components/home/HeroBanne';
import { SearchFilter } from './components/home/SearchFilter';
import { PropertyGrid } from './components/home/PropertyGrid';
import { StatsCounter } from './components/home/StatsCounter';
import { ServiceCard } from './components/home/ServicesCard';

export function App() {
  const [selectedLocation, setSelectedLocation] = useState('');
  const [selectedType, setSelectedType] = useState('');

  const handleSearch = (location: string, type: string) => {
    setSelectedLocation(location);
    setSelectedType(type);
  };

  return (
    <div id="accueil" className="min-h-screen bg-[#05110d] text-neutral-100 font-sans selection:bg-amber-500 selection:text-neutral-950">
      <Navbar />
      <main>
        <HeroBanne />
        <SearchFilter onSearch={handleSearch} />
        <PropertyGrid selectedLocation={selectedLocation} selectedType={selectedType} />
        <StatsCounter />
        <ServiceCard />
      </main>
      <Footer />
    </div>
  );
}

export default App;