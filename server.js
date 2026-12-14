const express = require("express");

const app = express();

const PORT = 3000;

app.get("/", (req, res) => {
    res.json({
        sistema: "API de Inventario",
        descripcion: "Servicio para gestionar productos y existencias en Docker"
    });
});

app.get("/estado", (req, res) => {
    res.json({
        estado: "activo",
        mensaje: "El servicio está activo y funcionando correctamente"
    });
});

app.listen(PORT, () => {
    console.log(`Servidor funcionando en el puerto ${PORT}`);
});