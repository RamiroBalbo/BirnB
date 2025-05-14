export class UsuarioController {
  constructor(usuarioService) {
    this.usuarioService = usuarioService;
  }

  async create(req, res, next) {
    try {
      const usuario = await this.usuarioService.create(req.body);
      res.status(201).json(usuario);
    } catch (error) {
      next(error);
    }
  }

  async delete(req, res, next) {
    try {
      await this.usuarioService.delete(req.params.id);
      res.status(204).send();
    }
    catch (error) {
      next(error);
    }
  }
}