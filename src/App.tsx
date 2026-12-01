/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { CategorySection } from './components/CategorySection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { VehicleDiscovery } from './components/VehicleDiscovery';
import { VehicleModal } from './components/VehicleModal';
import { WhyChooseSection } from './components/WhyChooseSection';
import { type SampleVehicle, type VehicleCategoryId } from './data/vehicles';

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState<VehicleCategoryId>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeVehicle, setActiveVehicle] = useState<SampleVehicle | null>(null);
  const [preselectedVehicle, setPreselectedVehicle] = useState('');

  const handleQuickFilter = (category: VehicleCategoryId, query: string) => {
    setSelectedCategory(category);
    setSearchQuery(query);
  };

  const handleRequestQuote = (vehicle: SampleVehicle) => {
    setPreselectedVehicle(`${vehicle.year} ${vehicle.name}`);
    setActiveVehicle(null);
    const contactEl = document.getElementById('contact');
    contactEl?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#102B46]">
      <Navbar />

      <main className="flex-1">
        <Hero
          selectedCategory={selectedCategory}
          searchQuery={searchQuery}
          onQuickFilter={handleQuickFilter}
        />

        <CategorySection
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
        />

        <VehicleDiscovery
          selectedCategory={selectedCategory}
          searchQuery={searchQuery}
          onSelectCategory={setSelectedCategory}
          onSearchChange={setSearchQuery}
          onViewDetails={setActiveVehicle}
        />

        <WhyChooseSection />

        <AboutSection />

        <ContactSection preselectedVehicle={preselectedVehicle} />
      </main>

      <Footer />

      <VehicleModal
        vehicle={activeVehicle}
        onClose={() => setActiveVehicle(null)}
        onRequestQuote={handleRequestQuote}
      />
    </div>
  );
}
