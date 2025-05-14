import { Usuario } from "../models/entidades/Usuario.js";

export class UsuarioService {
    constructor(usuarioRepositorio) {
        this.usuarioRepositorio = usuarioRepositorio;
    }

    async create(usuarioData) {
        // const errores = this.validarAlojamiento(usuarioData);
        // if (errores.length > 0) {
        //     throw new AlojamientoAtributosNoValidosException('Error de validación', errores);
        // }

        // const existe = await this.usuarioRepositorio.findByName(usuarioData.nombre);
        // if (existe) {
        //     // throw new AlojamientoAlreadyExistsException(`Ya existe un alojamiento con el nombre ${usuarioData.nombre}`);
        // }
        const usuario = new Usuario(usuarioData);
        const usuarioCreado = await this.usuarioRepositorio.create(usuario);
        return this.toDTO(usuarioCreado);
    }

    toDTO(usuario) {    
        return {
          nombre: usuario.nombre?.trim() || '',
          email: usuario.email?.trim() || '',
          tipo: usuario.tipo?.trim() || 'HUESPED' //TODO mejorar
        };
      }
}