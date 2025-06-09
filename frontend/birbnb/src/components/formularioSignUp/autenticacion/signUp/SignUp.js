import './signUp.css';
import {Login} from '../login/Login'

const SignUp = () => {
  return (
    <section className="signup-container">
      <h2>Crear cuenta</h2>
      <form className="signup-form" onSubmit={handleSubmbit}>
        <input 
          type="text"
          id="nombre-completo"
          name="nombre-completo" 
          placeholder="Nombre completo" 
          required 
        />
        <input 
          type="email" 
          id="email"
          name="email"
          placeholder="Correo electrónico" 
          required 
        />
        <input 
          type="password" 
          id="password"
          name="password"
          placeholder="**********" 
          required 
        />
        <input
          type="password"
          id="confirm-password"
          name="confirm-password"
          placeholder="**********"
          required
        />
        <button type="submit">Registrarme</button>
        <p>
          ¿Ya tenés cuenta? <a href={Login}>Iniciar sesión</a>
        </p>
      </form>
    </section>
  );
};

export default SignUp;