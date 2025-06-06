import './signUp.css'

export const SignUp = () => {
    return (
        <div className="signup-container">
            <h2>Crear cuenta</h2>
            <form className="signup-form">
                <input type="text" placeholder="Nombre completo" required />
                <input type="email" placeholder="Correo electrónico" required />
                <input type="password" placeholder="Contraseña" required />
                <button type="submit">Registrarme</button>
                <p>¿Ya tenés cuenta? <a href="/login">Iniciar sesión</a></p>
            </form>
        </div>
    )
}