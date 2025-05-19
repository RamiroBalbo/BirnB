import { Usuario } from "../models/entidades/Usuario.js";
import { UsuarioNotFoundException } from "../exceptions/UsuarioExceptions.js";
import { UsuarioAlreadyExistsException } from "../exceptions/UsuarioExceptions.js";
import { UsuarioAtributosNoValidosException } from "../exceptions/UsuarioExceptions.js";
export class UsuarioService {
  constructor(usuarioRepositorio) {
    this.usuarioRepositorio = usuarioRepositorio;
  }

  async create(usuarioData) {
    this.validarUsuario(usuarioData);

    const existe = await this.usuarioRepositorio.findEmail(usuarioData.email);
    if (existe) {
        throw new UsuarioAlreadyExistsException(`Ya existe un usuario con el mail ${usuarioData.email}`);
    }
    const usuario = new Usuario(usuarioData);
    const usuarioCreado = await this.usuarioRepositorio.create(usuario);
    return this.toDTO(usuarioCreado);
  }

  async findAll(page = 1, limit = 10) {
    const result = await this.usuarioRepositorio.findAll(
      parseInt(page),
      parseInt(limit)
    );

    return {
      ...result,
      items: result.items.map(alojamiento => this.toDTO(alojamiento))
    };
  }

  async delete(id) {
    const deleted = await this.usuarioRepositorio.delete(id);
    if (!deleted) {
      throw new UsuarioNotFoundException(`Usuario con id ${id} no encontrado`);
    }
    return deleted;
  }

  toDTO(usuario) {
    return {
      id: usuario._id,
      nombre: usuario.nombre?.trim() || '',
      email: usuario.email?.trim() || '',
      tipo: usuario.tipo?.trim() || 'HUESPED'
    };
  }

  validarUsuario(usuarioData) {
    if(!usuarioData.email || !/^\S+@\S+\.\S+$/.test(usuarioData.email)) {
      throw new UsuarioAtributosNoValidosException("El email es obligatorio!! ")
    }
  }
}