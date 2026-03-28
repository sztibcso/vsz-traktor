const About = () => {
  const teamMembers = [
    {
      id: 1,
      name: "Nagy István",
      position: "Ügyvezető",
      image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400",
      description:
        "Több mint 25 éves tapasztalattal rendelkezik a mezőgazdasági gépek világában.",
    },
    {
      id: 2,
      name: "Kovács Péter",
      position: "Értékesítési vezető",
      image:
        "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400",
      description:
        "Szakértő tanácsadó, aki segít megtalálni az Ön igényeinek megfelelő gépet.",
    },
    {
      id: 3,
      name: "Tóth Gábor",
      position: "Szerviz vezető",
      image:
        "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400",
      description:
        "Gondoskodik arról, hogy minden gépünk a legjobb műszaki állapotban legyen.",
    },
  ];

  return (
    <div className="bg-gray-50">
      {/* Hero szekció */}
      <section className="bg-primary-600 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-6">Rólunk</h1>
          <p className="text-xl max-w-3xl mx-auto">
            A TraktorKft 2000 óta szolgálja ki ügyfeleit a legmagasabb
            színvonalon. Célunk, hogy megbízható partnerei legyünk minden
            mezőgazdasági vállalkozásnak.
          </p>
        </div>
      </section>

      {/* Történetünk */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-gray-800 mb-6">
                Történetünk
              </h2>
              <p className="text-lg text-gray-700 leading-relaxed mb-4">
                A TraktorKft-t 2000-ben alapítottuk, azzal a céllal, hogy
                minőségi mezőgazdasági gépeket és professzionális szolgáltatást
                nyújtsunk ügyfeleink számára.
              </p>
              <p className="text-lg text-gray-700 leading-relaxed mb-4">
                Az elmúlt több mint 20 év során több ezer elégedett ügyféllel
                dolgoztunk együtt, és büszkén mondhatjuk, hogy a régió egyik
                vezető traktorkereskedése lettünk.
              </p>
              <p className="text-lg text-gray-700 leading-relaxed">
                Csapatunk folyamatosan képzi magát, hogy mindig naprakész
                ismeretekkel rendelkezzünk a legújabb technológiák és gépek
                terén.
              </p>
            </div>

            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=600"
                alt="Cégünk"
                className="rounded-lg shadow-2xl"
              />
              <div className="absolute -bottom-6 -left-6 bg-green-600 text-white p-6 rounded-lg shadow-xl">
                <p className="text-5xl font-bold">20+</p>
                <p className="text-lg">év tapasztalat</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Értékeink */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-gray-800 text-center mb-12">
            Értékeink
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-gray-50 p-8 rounded-lg">
              <div className="text-4xl mb-4">🎯</div>
              <h3 className="text-2xl font-bold text-gray-800 mb-3">
                Megbízhatóság
              </h3>
              <p className="text-gray-600">
                Csak olyan gépeket kínálunk, amelyekben mi magunk is megbízunk.
              </p>
            </div>

            <div className="bg-gray-50 p-8 rounded-lg">
              <div className="text-4xl mb-4">💎</div>
              <h3 className="text-2xl font-bold text-gray-800 mb-3">Minőség</h3>
              <p className="text-gray-600">
                Minden egyes gép alapos ellenőrzésen esik át értékesítés előtt.
              </p>
            </div>

            <div className="bg-gray-50 p-8 rounded-lg">
              <div className="text-4xl mb-4">🤝</div>
              <h3 className="text-2xl font-bold text-gray-800 mb-3">
                Partnerség
              </h3>
              <p className="text-gray-600">
                Hosszú távú kapcsolatot építünk ügyfeleinkkel, nem csak eladunk.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Csapatunk */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-gray-800 text-center mb-12">
            Csapatunk
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            {teamMembers.map((member) => (
              <div
                key={member.id}
                className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow"
              >
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-64 object-cover"
                />
                <div className="p-6">
                  <h3 className="text-2xl font-bold text-gray-800 mb-1">
                    {member.name}
                  </h3>
                  <p className="text-green-600 font-semibold mb-3">
                    {member.position}
                  </p>
                  <p className="text-gray-600">{member.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA szekció */}
      <section className="py-16 bg-green-700 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-6">
            Készen áll az együttműködésre?
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Vegye fel velünk a kapcsolatot, és találjuk meg együtt az Ön számára
            legmegfelelőbb megoldást!
          </p>
          <a
            href="/kapcsolat"
            className="inline-block bg-white text-primary-600 hover:bg-gray-100 font-bold px-8 py-4 rounded-lg transition-colors"
            > Kapcsolatfelvétel
          </a>
        </div>
      </section>
    </div>
  );
};

export default About;
