const { Router } = require("express");
const validate = require("../middlewares/validate");
const { crearProductoValidator } = require("../validators/productoValidator");
const { crearProducto, listarProducto, obtenerProducto, eliminarProducto, actualizarProducto } = require("../controllers/productoController");

const productoRouter = Router();

productoRouter.post('/', crearProductoValidator, validate, crearProducto);
productoRouter.get('/', listarProducto);
productoRouter.get("/:id", obtenerProducto);
productoRouter.put("/:id", crearProductoValidator, validate, actualizarProducto);
productoRouter.delete("/:id", eliminarProducto);

module.exports = productoRouter
