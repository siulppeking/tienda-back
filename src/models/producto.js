const { model, Schema } = require("mongoose");

const productoSchema = Schema({
    nombre: { type: String, required: true, trim: true },
    precio: { type: Number, required: true, min: 0 },
});

const Producto = model("productos", productoSchema);

module.exports = Producto;