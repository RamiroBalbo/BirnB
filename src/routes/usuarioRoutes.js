import { UsuarioController } from "../controllers/UsuarioController.js";

export default function registerUsuarioRoutes(app, getController) {

    app.post("/usuario/signUp", (req, res, next) => {
        getController(UsuarioController).create(req, res, next)
    });

    //app.get("/usuario/login", (req, res, next) => {
    //    getController(UsuarioController).find
    //})

    app.get("/usuario", (req, res, next) => {
        getController(UsuarioController).findAll(req, res, next);
    })

    app.delete("/usuario/:id", (req, res, next) => {
        getController(UsuarioController).delete(req, res, next)
    })

} 