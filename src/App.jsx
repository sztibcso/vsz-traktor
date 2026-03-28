import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import MessengerChat from './components/MessengerChat';
import Home from './pages/Home';
import About from './pages/About';
import Tractors from './pages/Tractors';
import Contact from './pages/Contact';

function App() {
  return (
    <Router>
      <div className="flex flex-col min-h-screen overflow-x-hidden">
        <Header />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/rolunk" element={<About />} />
            <Route path="/traktorok" element={<Tractors />} />
            <Route path="/kapcsolat" element={<Contact />} />
          </Routes>
        </main>
        <Footer />
        <MessengerChat />
      </div>
    </Router>
  );
}

export default App;