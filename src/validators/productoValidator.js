const { body } = require("express-validator");

const crearProductoValidator = [
    body("nombre")
        .notEmpty().withMessage("El nombre es requerido")
        .isLength({ min: 3 }).withMessage("El nombre debe tener al menos 3 caracteres"),
    body("precio")
        .isNumeric().withMessage("El precio debe ser un número")
        .custom(value => value >= 0).withMessage("El precio no puede ser negativo")
];

module.exports = {
    crearProductoValidator
}