
import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Sidebar from './components/Sidebar';
import Dashboard from './pages/Dashboard';
import Robots from './pages/Robots';

import './App.css';

function App() {
  return (
    <BrowserRouter>
      <div className="app-layout">

        <Sidebar />

        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/robots" element={<Robots />} />
        </Routes>

      </div>
    </BrowserRouter>
  );
}

export default App;
