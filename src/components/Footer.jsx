import { Link } from 'react-router-dom';
import { FaPhone, FaEnvelope, FaMapMarkerAlt, FaFacebookMessenger } from 'react-icons/fa';

const Footer = () => {
  const contactInfo = {
    phone: '+36 70 734 3374',
    email: 'vertestraktor@gmail.com',
    address: '2837. Vértesszőlős, Bánhidai utca',
    messenger: 'https://m.me/traktoroldal',
    coordinates: {
      lat: 47.4979,
      lng: 19.0402,
    },
  };

  const menuItems = [
    { name: 'Kezdőoldal', path: '/' },
    { name: 'Rólunk', path: '/rolunk' },
    { name: 'Traktorok', path: '/traktorok' },
    { name: 'Kapcsolat', path: '/kapcsolat' },
  ];

  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-white">
      <div className="container mx-auto px-4 py-12 max-w-8xl">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Kapcsolat rész */}
          <div>
            <h3 className="text-xl font-bold mb-6 text-primary-400">Kapcsolat</h3>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <FaPhone className="text-primary-400 mt-1 flex-shrink-0" />
                <a 
                  href={`tel:${contactInfo.phone}`}
                  className="hover:text-primary-400 transition-colors"
                >
                  {contactInfo.phone}
                </a>
              </div>
              
              <div className="flex items-start gap-3">
                <FaEnvelope className="text-primary-400 mt-1 flex-shrink-0" />
                <a 
                  href={`mailto:${contactInfo.email}`}
                  className="hover:text-primary-400 transition-colors"
                >
                  {contactInfo.email}
                </a>
              </div>
              
              <div className="flex items-start gap-3">
                <FaFacebookMessenger className="text-primary-400 mt-1 flex-shrink-0" />
                <a 
                  href={contactInfo.messenger}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-primary-400 transition-colors"
                >
                  Messenger
                </a>
              </div>
              
              <div className="flex items-start gap-3">
                <FaMapMarkerAlt className="text-primary-400 mt-1 flex-shrink-0" />
                <span>{contactInfo.address}</span>
              </div>

              {/* Google Maps */}
              <div className="mt-4">
                <iframe
                  src={`https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2695.250769841634!2d${contactInfo.coordinates.lng}!3d${contactInfo.coordinates.lat}!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDfCsDI5JzUyLjQiTiAxOcKwMDInMjQuNyJF!5e0!3m2!1shu!2shu!4v1234567890123!5m2!1shu!2shu`}
                  width="100%"
                  height="200"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="rounded-lg"
                  title="Telephely térkép"
                ></iframe>
              </div>
            </div>
          </div>

          {/* Logo középen */}
          <div className="flex flex-col items-center justify-start">
            <Link to="/" className="flex flex-col items-center group">
              <div className="w-20 h-20 bg-primary-500 rounded-full flex items-center justify-center text-white font-bold text-3xl group-hover:bg-primary-600 transition-colors">
                T
              </div>
              <span className="mt-4 text-2xl font-bold text-white group-hover:text-primary-400 transition-colors">
                TraktorKft
              </span>
            </Link>
            <p className="mt-4 text-gray-400 text-center text-sm">
              Megbízható partnere a mezőgazdasági gépek világában
            </p>
          </div>

          {/* Oldaltérkép - JOBBRA IGAZÍTVA */}
          <div className="text-right">
            <h3 className="text-xl font-bold mb-6 text-primary-400">Oldaltérkép</h3>
            <ul className="space-y-3 inline-block text-left">
              {menuItems.map((item) => (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    className="hover:text-primary-400 transition-colors flex items-center gap-2"
                  >
                    <span className="text-primary-400">›</span>
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="border-t border-gray-800">
        <div className="container mx-auto px-4 py-4 max-w-8xl">
          <p className="text-center text-gray-400 text-sm">
            © {currentYear} TraktorKft. Minden jog fenntartva.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;