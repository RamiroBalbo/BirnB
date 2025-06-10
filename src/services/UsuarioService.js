import { Usuario } from "../models/entidades/Usuario.js";
import { AlreadyExistsException, ValidationException, NotFoundException } from "../exceptions/ErroresComunes.js";
export class UsuarioService {
  constructor(usuarioRepositorio) {
    this.usuarioRepositorio = usuarioRepositorio;
  }

  async create(usuarioData) {
    this.validarUsuario(usuarioData);

    const existe = await this.usuarioRepositorio.findByEmail(usuarioData.email);
    if (existe) {
        throw new AlreadyExistsException(`Ya existe un usuario con el mail ${usuarioData.email}`);
    }
    const usuario = new Usuario(usuarioData);
    const usuarioCreado = await this.usuarioRepositorio.create(usuario);
    return this.toDTO(usuarioCreado);
  }

  async findUser(usuarioData) {
    this.validarUsuario(usuarioData)

    const usuario = await this.usuarioRepositorio.findByEmail(usuarioData.email)
    if (!usuario) {
      throw new NotFoundException(`Usuario con email ${usuarioData.email} inexistente`)
    }
    if (usuarioData.password !== usuario.password) {
      throw new ValidationException(`Contraseña incorrecta`)
    }
    return this.toDTO(usuario)
  }
  async buscarUsuarioLogeado(email){
     const usuario = await this.usuarioRepositorio.findByEmail(email)
    if (!usuario) {
      throw new NotFoundException(`Usuario con email ${email} inexistente`)
    }
    return usuario;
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
      throw new NotFoundException(`Usuario con id ${id} no encontrado`);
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
    const errores = []

    if(!usuarioData.email || !/^\S+@\S+\.\S+$/.test(usuarioData.email)) {
      errores.push("Mail incompleto o incorrecto")
    }

    const resultado = validarPassword(usuarioData.password)
    if(!resultado.esValida) {
      errores.concat(resultado.errores)
    }

    if(errores.length > 0) {
      throw new ValidationException(errores.join(" | "))
    }
  }
}

function validarPassword(password) {
  const errores = [];

  if (password.length < 8) {
    errores.push("Debe tener al menos 8 caracteres.");
  }
  if (!/[a-z]/.test(password)) {
    errores.push("Debe contener al menos una letra minúscula.");
  }
  if (!/[A-Z]/.test(password)) {
    errores.push("Debe contener al menos una letra mayúscula.");
  }
  if (!/\d/.test(password)) {
    errores.push("Debe contener al menos un número.");
  }
  if (!/[\W_]/.test(password)) {
    errores.push("Debe contener al menos un símbolo (como !, @, #, etc).");
  }

  if (errores.length > 0) {
    return { esValida: false, errores };
  } else {
    return { esValida: true, errores: [] };
  }
}
