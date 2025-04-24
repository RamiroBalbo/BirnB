# 2025-1c-lu-sa-grupo-05

zod: Herramienta para validar strings de forma eficiente


Aclaraciones:
El estado de la reserva NO debe actualizarse directamente. Para eso se debe crear una instancia de CambioEstadoReserva, que actualiza el estado, registra el cambio y lanza notificaciones.

-- duda/problemas
Solucionar problema del return de el factoryNotification, ya que la Reserva no utiliza la notificacion que devuelve el factory, y el constructor de reserva tampoco podria devolverla.
