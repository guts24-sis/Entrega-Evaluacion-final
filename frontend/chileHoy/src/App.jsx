import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './components/Home';
import Indicadores from './pages/Indicadores';
import About from './components/About';
import Contacto from './components/Contacto';
import Politicas from './components/Politicas';

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <div className="min-vh-100">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/indicadores" element={<Indicadores />} />
          <Route path="/about" element={<About />} />
          <Route path="/contacto" element={<Contacto />} />
          <Route path="/politicas" element={<Politicas />} />
        </Routes>
      </div>
      <Footer />
    </BrowserRouter>
  );
}

export default App;