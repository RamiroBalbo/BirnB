import './Login.css';
import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';

const FormularioLogin = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post('/api/login', {email, password});

      console.log('Login exitoso:', response.data);

      navigate('/home');
    } catch (err) {
      setError('Correo o contraseña incorrectos');
    }
  };

  return (
    <section className="login-container">
      <h2>Iniciar sesión</h2>
      <form className="login-form" onSubmit={handleSubmit}>
        <input 
          type="email" 
          id="email"
          name="email"
          placeholder="Correo electronico" 
          required 
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <input 
          type="password"
          id="password"
          name="password" 
          placeholder="**********" 
          required
          value={password}
          onChange={(e) => setPassword(e.target.value)} 
        />
        {error && <p className="error-msg">{error}</p>}
        <button type="submit">Ingresar</button>
        <p>
          ¿No tenés cuenta? <Link to="/signup">Registrate</Link>
        </p>
      </form>
    </section>
  );
};

export default Login; 