import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  FaFacebook,
  FaInstagram,
  FaYoutube,
  FaBars,
  FaTimes,
  FaPhone,
  FaEnvelope,
  FaMapMarkerAlt,
} from "react-icons/fa";
import logo from '../assets/logo.svg';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const menuItems = [
    { name: "Kezdőoldal", path: "/" },
    { name: "Rólunk", path: "/rolunk" },
    { name: "Traktorok", path: "/traktorok" },
    { name: "Kapcsolat", path: "/kapcsolat" },
  ];

  const socialLinks = [
    { icon: FaFacebook, url: "https://facebook.com", label: "Facebook" },
    { icon: FaInstagram, url: "https://instagram.com", label: "Instagram" },
    { icon: FaYoutube, url: "https://youtube.com", label: "YouTube" },
  ];

  const contactInfo = {
    phone: '+36 70 734 3374',
    email: 'vertestraktor@gmail.com',
    address: '2837. Vértesszőlős, Bánhidai utca',
  };

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  const isActive = (path) => location.pathname === path;

  return (
    <header className="sticky top-0 z-50 bg-white shadow-md">
      {/* Felső sáv - Kapcsolati információk - FEKETE SZÖVEG + VASTAGABB */}
      <div className="bg-primary-500">
        <div className="container mx-auto px-4 py-3 max-w-8xl">
          <div className="flex flex-wrap justify-center md:justify-between items-center gap-4 text-black font-semibold">
            <div className="flex items-center gap-2">
              <FaPhone className="text-sm" />
              <a href={`tel:${contactInfo.phone}`} className="hover:underline">
                {contactInfo.phone}
              </a>
            </div>
            <div className="flex items-center gap-2">
              <FaEnvelope className="text-sm" />
              <a
                href={`mailto:${contactInfo.email}`}
                className="hover:underline"
              >
                {contactInfo.email}
              </a>
            </div>
            <div className="flex items-center gap-2">
              <FaMapMarkerAlt className="text-sm" />
              <span>{contactInfo.address}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Fő navigációs sáv */}
      <nav className="container mx-auto px-4 py-4 max-w-8xl">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <Link to="/" className="flex items-center">
            <img src={logo} alt="TraktorKft Logo" className="h-12 w-12" />
            <span className="ml-3 text-xl font-bold text-gray-800">
              TraktorKft
            </span>
          </Link>

          {/* Desktop menü */}
          <ul className="hidden lg:flex space-x-8">
            {menuItems.map((item) => (
              <li key={item.path}>
                <Link
                  to={item.path}
                  className={`text-gray-700 hover:text-primary-500 transition-colors font-medium ${
                    isActive(item.path)
                      ? "text-primary-500 border-b-2 border-primary-500 pb-1"
                      : ""
                  }`}
                >
                  {item.name}
                </Link>
              </li>
            ))}
          </ul>

          {/* Közösségi média ikonok - Desktop */}
          <div className="hidden lg:flex space-x-4">
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-600 hover:text-primary-500 transition-colors text-xl"
                aria-label={social.label}
              >
                <social.icon />
              </a>
            ))}
          </div>

          {/* Hamburger menü gomb - Mobile */}
          <button
            onClick={toggleMenu}
            className="lg:hidden text-gray-700 text-2xl focus:outline-none"
            aria-label="Menü megnyitása"
          >
            {isMenuOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>

        {/* Mobile menü */}
        {isMenuOpen && (
          <div className="lg:hidden mt-4 pb-4 border-t border-gray-200 pt-4">
            <ul className="space-y-4">
              {menuItems.map((item) => (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    onClick={toggleMenu}
                    className={`block text-gray-700 hover:text-primary-500 transition-colors font-medium ${
                      isActive(item.path) ? "text-primary-500" : ""
                    }`}
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>

            {/* Közösségi média - Mobile */}
            <div className="flex space-x-6 mt-6 justify-center">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-600 hover:text-primary-500 transition-colors text-2xl"
                  aria-label={social.label}
                >
                  <social.icon />
                </a>
              ))}
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Header;
