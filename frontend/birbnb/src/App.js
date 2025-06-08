import './App.css';
import { Route, Routes, BrowserRouter } from 'react-router-dom';
import { HomePage } from './features/home/HomePage';
import Layout from './features/layout/Layout'
import { HistorialReserva } from "../../birbnb/src/reserva/historialReserva"
import NotificacionsPage from './features/notifications/NotificationsPage';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />} >
          <Route index element={<HomePage />} />
          <Route path="/notificaciones" element={<NotificacionsPage />} ></Route>
          <Route path="/reserva-historial" element={< HistorialReserva />} > </Route>
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;