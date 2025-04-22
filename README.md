# 2025-1c-lu-sa-grupo-05

zod: Herramienta para validar strings de forma eficiente


Aclaraciones:
El estado de la reserva NO debe actualizarse directamente. Para eso se debe crear una instancia de CambioEstadoReserva, que actualiza el estado, registra el cambio y lanza notificaciones.

-- duda/problemas
Solucionar problema del return de el factoryNotification, ya que la Reserva no utiliza la notificacion que devuelve el factory, y el constructor de reserva tampoco podria devolverla.

--
Implementar sistema de notificaciones: EndPoint para obtener la lista de notificaciones sin leer de un usuario (Get)
                                       EndPoint para obtener la lista de notificaciones leidas de un usuario (Get)
                                       EndPoint para marcar una notificación como leida (Patch)
                                       Implementar una funcion en la cual cada vez que el usuario haga un get de sus notificaciones se verifique si tiene un checkIn proximo que hacer, y en caso que asi sea se le mande la notificacion de recordatorio de checkIn y checkOut