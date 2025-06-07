import './App.css';
import { Route, Routes, BrowserRouter } from 'react-router-dom';
import { HomePage }  from './features/home/HomePage';
import Layout  from './features/layout/Layout'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />} >
          <Route index element={<HomePage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;