import ContactForm from "../components/ContactForm";
import { FaPhone, FaEnvelope, FaMapMarkerAlt, FaClock } from "react-icons/fa";

const Contact = () => {
  const contactInfo = {
    phone: "+36 20 123 4567",
    email: "info@vertesszolostratkor.hu",
    address: "2837 Vértesszőlős, Arany János utca 4",
    coordinates: {
      lat: 47.4979, //csere
      lng: 19.0402, //csere
    },
    openingHours: [
      { day: "Hétfő - Péntek", hours: "8:00 - 17:00" },
      { day: "Szombat", hours: "9:00 - 13:00" },
      { day: "Vasárnap", hours: "Zárva" },
    ],
  };

  return (
    <div className="bg-gray-50">
      {/* Hero szekció */}
      <section className="bg-primary-600 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-6">Kapcsolat</h1>
          <p className="text-xl max-w-3xl mx-auto">
            Keressen minket bizalommal! Készséggel állunk rendelkezésére.
          </p>
        </div>
      </section>

      {/* Kapcsolati információk */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
            {/* Telefonszám */}
            <div className="bg-white p-6 rounded-lg shadow-lg text-center hover:shadow-xl transition-shadow">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <FaPhone className="text-primary-600 text-2xl" />
              </div>
              <h3 className="font-bold text-gray-800 mb-2">Telefonszám</h3>
              <a
                href={`tel:${contactInfo.phone}`}
                className="text-primary-600 hover:text-primary-700 font-semibold"
              >
                {contactInfo.phone}
              </a>
            </div>

            {/* Email */}
            <div className="bg-white p-6 rounded-lg shadow-lg text-center hover:shadow-xl transition-shadow">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <FaEnvelope className="text-primary-600 text-2xl" />
              </div>
              <h3 className="font-bold text-gray-800 mb-2">Email</h3>
              <a
                href={`mailto:${contactInfo.email}`}
                className="text-primary-600 hover:text-primary-700 font-semibold"
              >
                {contactInfo.email}
              </a>
            </div>

            {/* Cím */}
            <div className="bg-white p-6 rounded-lg shadow-lg text-center hover:shadow-xl transition-shadow">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <FaMapMarkerAlt className="text-primary-600 text-2xl" />
              </div>
              <h3 className="font-bold text-gray-800 mb-2">Címünk</h3>
              <p className="text-gray-600">{contactInfo.address}</p>
            </div>

            {/* Nyitvatartás */}
            <div className="bg-white p-6 rounded-lg shadow-lg text-center hover:shadow-xl transition-shadow">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <FaClock className="text-primary-600 text-2xl" />
              </div>
              <h3 className="font-bold text-gray-800 mb-2">Nyitvatartás</h3>
              <div className="text-sm text-gray-600">
                {contactInfo.openingHours.map((item, index) => (
                  <div key={index} className="mb-1">
                    <span className="font-semibold">{item.day}:</span>{" "}
                    {item.hours}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Térkép és Form */}
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Google Maps */}
            <div>
              <h2 className="text-3xl font-bold text-gray-800 mb-6">
                Találjon meg minket!
              </h2>
              <div className="bg-white rounded-lg shadow-lg overflow-hidden">
                <iframe
                  src={`https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2695.250769841634!2d${contactInfo.coordinates.lng}!3d${contactInfo.coordinates.lat}!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDfCsDI5JzUyLjQiTiAxOcKwMDInMjQuNyJF!5e0!3m2!1shu!2shu!4v1234567890123!5m2!1shu!2shu`}
                  width="100%"
                  height="450"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Telephely térkép"
                  className="w-full"
                ></iframe>
              </div>

              {/* Útbaigazítás */}
              <div className="mt-6 bg-green-50 border border-green-200 rounded-lg p-6">
                <h3 className="font-bold text-gray-800 mb-3">Megközelítés</h3>
                <ul className="space-y-2 text-gray-700">
                  <li>🚗 Autóval: M1-es autópályáról 15 perc</li>
                  <li>🚌 Tömegközlekedéssel: 16-os busz, Fő utca megálló</li>
                  <li>🅿️ Ingyenes parkolás a telephelyen</li>
                </ul>
              </div>
            </div>

            {/* Kapcsolati űrlap */}
            <div>
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
