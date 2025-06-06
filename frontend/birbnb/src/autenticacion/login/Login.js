import './Login.css'

export const Login = () => {
    return (
        <div className="login-container">
            <h2>Iniciar sesión</h2>
            <form className ="login-form">
                <input type="email" placeholder="Correo electronico" required />
                <input type="password" placeholder="contraseña" required />
                <button type="submit">Entrar</button>
                <p>¿No tenés cuenta? <a href="/signup">Registrate</a></p>
            </form>
        </div>
    )
}