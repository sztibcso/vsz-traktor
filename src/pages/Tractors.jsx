import { useState } from 'react';
import TractorCard from '../components/TractorCard';
import { useTractors } from '../hooks/useTractors';

const Tractors = () => {
  const [activeTab, setActiveTab] = useState('new');
  const { tractors, loading, error } = useTractors();

  const filteredTractors = tractors.filter(
    (tractor) => tractor.condition === activeTab
  );

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Hero szekció - TELJES SZÉLESSÉGŰ */}
      <section className="bg-primary-600 text-white py-20">
        <div className="container mx-auto px-4 max-w-8xl text-center">
          <h1 className="text-5xl font-bold mb-6">Traktorok</h1>
          <p className="text-xl max-w-3xl mx-auto">
            Böngésszen kínálatunkban és találja meg az Ön számára ideális traktort!
          </p>
        </div>
      </section>

      {/* Rövid leírás */}
      <section className="py-12 bg-white">
        <div className="mx-0 lg:mx-8 xl:mx-16 2xl:mx-24">
          <div className="container mx-auto px-4 max-w-8xl">
            <div className="max-w-3xl mx-auto text-center">
              <p className="text-lg text-gray-700 leading-relaxed">
                Széles választékban kínálunk új és használt traktorokat a legismertebb 
                gyártóktól. Minden gépünk alapos műszaki ellenőrzésen esik át, 
                így garantáljuk a megbízható működést.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Tab-ok + Traktorok */}
      <section className="py-8">
        <div className="mx-0 lg:mx-8 xl:mx-16 2xl:mx-24">
          <div className="container mx-auto px-4 max-w-8xl">
            {/* Tab gombok - UGYANOLYAN SZÉLES MINT A TARTALOM */}
            <div className="grid grid-cols-2 gap-0 rounded-lg shadow-lg overflow-hidden mb-12">
              <button
                onClick={() => setActiveTab('new')}
                className={`py-4 font-bold text-lg transition-colors ${
                  activeTab === 'new'
                    ? 'bg-primary-500 text-white'
                    : 'bg-white text-gray-700 hover:bg-gray-100'
                }`}
              >
                Új Traktorok
              </button>
              <button
                onClick={() => setActiveTab('used')}
                className={`py-4 font-bold text-lg transition-colors ${
                  activeTab === 'used'
                    ? 'bg-primary-500 text-white'
                    : 'bg-white text-gray-700 hover:bg-gray-100'
                }`}
              >
                Használt Traktorok
              </button>
            </div>

            {/* Betöltés */}
            {loading && (
              <div className="flex justify-center items-center py-20">
                <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-primary-500"></div>
              </div>
            )}

            {/* Hiba */}
            {error && (
              <div className="max-w-2xl mx-auto bg-red-100 border border-red-400 text-red-700 px-6 py-4 rounded-lg">
                <p className="font-bold">Hiba történt az adatok betöltése során</p>
                <p>{error}</p>
              </div>
            )}

            {/* Traktor kártyák */}
            {!loading && !error && (
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {filteredTractors.length > 0 ? (
                  filteredTractors.map((tractor) => (
                    <TractorCard key={tractor.id} tractor={tractor} />
                  ))
                ) : (
                  <div className="col-span-full text-center py-20">
                    <p className="text-xl text-gray-600">
                      Jelenleg nincsenek {activeTab === 'new' ? 'új' : 'használt'} traktorok a kínálatban.
                    </p>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Tractors;