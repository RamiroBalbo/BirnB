import ReservaCard from "../../components/historialReservas/ReservaCard";
import "../historialReservas/HistorialReservasPage.css";
import React, { useEffect, useState } from 'react';
import { findAllByUserId } from '../../services/reservaServicie';
import { useAuth } from '../../components/Context/usuarioContext';
import Pagination from '@mui/material/Pagination';

const HistorialReservasRecibidasPage = () => {
    const [reservas, setReservas] = useState([]);
    
}