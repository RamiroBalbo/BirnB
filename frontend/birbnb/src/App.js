import './App.css';
import { Route, Routes, BrowserRouter } from 'react-router-dom';
import { HomePage } from './features/HomePage';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
