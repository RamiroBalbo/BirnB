import "./NotificationBotonCard.css"
const NotificationBotonCard = ({texto, onClick, activo}) =>{
    <button
       className={`boton-noti ${activo ? 'activo' : ''}`}
       onClick={onClick}
    >
        {texto}
    </button>    
}

export default NotificationBotonCard

