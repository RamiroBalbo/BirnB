import './App.css';
import { Route, Routes, BrowserRouter } from 'react-router-dom';
import { HomePage } from './features/home/HomePage';
import Layout from './features/layout/Layout'
import NotificacionsPage from './features/notifications/NotificationsPage';
import HistorialReservasPage from './features/historialReservas/HistorialReservasPage';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />} >
          <Route index element={<HomePage />} />
          <Route path="/notificaciones" element={<NotificacionsPage />} ></Route>
          <Route path="/reserva-historial" element={< HistorialReservasPage />} > </Route>
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;