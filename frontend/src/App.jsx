import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './Pages/home';
import Proyecto from './Pages/proyecto';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Ruta principal */}
        <Route path="/" element={<Home />} />
        
        {/* Ruta dinámica que recibe el ID del proyecto */}
        <Route path="/proyecto/:id" element={<Proyecto />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;

