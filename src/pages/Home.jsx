import ImageSlider from '../components/ImageSlider';

const Home = () => {
  return (
    <div>
      {/* Kép slider - TELJES SZÉLESSÉGŰ */}
      <ImageSlider />

      {/* Bemutatkozó szekció - OLDALRA MARGIN */}
      <section className="py-16 bg-gray-50">
        {/* Margino csak nagy képernyőn */}
        <div className="mx-0 lg:mx-8 xl:mx-16 2xl:mx-24">
          <div className="container mx-auto px-4 max-w-8xl">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              {/* Szöveg */}
              <div>
                <h2 className="text-4xl font-bold text-gray-800 mb-6">
                  Üdvözöljük a TraktorKft-nél!
                </h2>
                <p className="text-lg text-gray-700 leading-relaxed mb-4">
                  Több mint 20 éves tapasztalattal rendelkezünk a mezőgazdasági gépek 
                  értékesítésében. Kínálatunkban megtalálhatók a legmodernebb új traktorok, 
                  valamint gondosan ellenőrzött, megbízható használt gépek.
                </p>
                <p className="text-lg text-gray-700 leading-relaxed mb-6">
                  Célunk, hogy ügyfeleink számára a legjobb ár-érték arányt és kiváló 
                  minőségű szolgáltatást nyújtsuk. Szakértő csapatunk minden lépésben 
                  segít, a gép kiválasztásától a szervízigényekig.
                </p>
                <a
                  href="/traktorok"
                  className="inline-block bg-primary-500 hover:bg-primary-600 text-white font-bold px-8 py-4 rounded-lg transition-colors"
                >
                  Tekintse meg kínálatunkat
                </a>
              </div>

              {/* Képek */}
              <div className="grid grid-cols-2 gap-4">
                <img
                  src="https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?w=400"
                  alt="Traktor 1"
                  className="rounded-lg shadow-lg hover:shadow-xl transition-shadow w-full h-64 object-cover"
                />
                <img
                  src="https://images.unsplash.com/photo-1605000797499-95a51c5269ae?w=400"
                  alt="Traktor 2"
                  className="rounded-lg shadow-lg hover:shadow-xl transition-shadow w-full h-64 object-cover mt-8"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Szolgáltatások */}
      <section className="py-16 bg-white">
        <div className="mx-0 lg:mx-8 xl:mx-16 2xl:mx-24">
          <div className="container mx-auto px-4 max-w-8xl">
            <h2 className="text-4xl font-bold text-gray-800 text-center mb-12">
              Miért válasszon minket?
            </h2>

            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center p-6">
                <div className="w-20 h-20 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-4xl">✓</span>
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-3">
                  Ellenőrzött Gépek
                </h3>
                <p className="text-gray-600">
                  Minden használt traktor alapos műszaki ellenőrzésen esik át vásárlás előtt.
                </p>
              </div>

              <div className="text-center p-6">
                <div className="w-20 h-20 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-4xl">€</span>
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-3">
                  Versenyképes Árak
                </h3>
                <p className="text-gray-600">
                  A piacon elérhető legjobb árakon kínáljuk termékeink széles választékát.
                </p>
              </div>

              <div className="text-center p-6">
                <div className="w-20 h-20 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-4xl">🤝</span>
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-3">
                  Szakértő Tanácsadás
                </h3>
                <p className="text-gray-600">
                  Tapasztalt csapatunk segít megtalálni az Ön igényeinek megfelelő gépet.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;