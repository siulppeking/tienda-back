const Producto = require("../models/producto");

// Crear producto
const crearProducto = async (req, res) => {
    try {
        const producto = new Producto(req.body);
        await producto.save();
        res.status(201).json(producto);
    } catch (error) {
        res.status(500).json({ error: "Error al crear el producto" });
    }
};

// Listar todos los productos con búsqueda opcional
const listarProducto = async (req, res) => {
    try {
        const { search } = req.query;
        let query = {};

        if (search && search.trim() !== "") {
            // Expresión regular: búsqueda parcial, sin importar mayúsculas/minúsculas
            query.nombre = { $regex: search.trim(), $options: "i" };
        }

        const productos = await Producto.find(query);
        res.json(productos);
    } catch (error) {
        res.status(500).json({ error: "Error al obtener productos" });
    }
};

// Obtener un producto por ID
const obtenerProducto = async (req, res) => {
    try {
        const producto = await Producto.findById(req.params.id);
        if (!producto) {
            return res.status(404).json({ error: "Producto no encontrado" });
        }
        res.json(producto);
    } catch (error) {
        res.status(500).json({ error: "Error al obtener el producto" });
    }
};

// Actualizar producto
const actualizarProducto = async (req, res) => {
    try {
        const producto = await Producto.findByIdAndUpdate(req.params.id, req.body, {
            new: true,
            runValidators: true
        });
        if (!producto) {
            return res.status(404).json({ error: "Producto no encontrado" });
        }
        res.json(producto);
    } catch (error) {
        res.status(500).json({ error: "Error al actualizar el producto" });
    }
};

// Eliminar producto
const eliminarProducto = async (req, res) => {
    try {
        const producto = await Producto.findByIdAndDelete(req.params.id);
        if (!producto) {
            return res.status(404).json({ error: "Producto no encontrado" });
        }
        res.json({ message: "Producto eliminado correctamente" });
    } catch (error) {
        res.status(500).json({ error: "Error al eliminar el producto" });
    }
};

module.exports = {
    crearProducto,
    listarProducto,
    obtenerProducto,
    actualizarProducto,
    eliminarProducto
};
