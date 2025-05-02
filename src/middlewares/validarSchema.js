// Este middleware solo sirve para encontrar errores de tipo 400. ya que solo usa zod
const validarSchema = (schema) => {
    return (req, res, next) => {
        const result = schema.safeParse({
            body: req.body,
            params: req.params,
            query: req.query,
        });

        if (!result.success) { return res.status(400).json({ error: result.error.errors }); }
        next();
    };
};

module.exports = { validarSchema };