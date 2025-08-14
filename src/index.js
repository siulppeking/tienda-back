require("dotenv").config();
const express = require("express");
const cors = require("cors");

const connectDB = require("./db");
const productoRouter = require("./routers/categoriaRouter");

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// Conectar a MongoDB
connectDB(process.env.MONGO_URI);

// Rutas
app.use("/api/productos", productoRouter);

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`🚀 Servidor en puerto ${PORT}`));