JavaScript
const express = require('express');
const app = express();
const port = 3000;

// Definimos la ruta '/hello'
app.get('/hello', (req, res) => {
res.json({ message: '¡Hola desde Node.js y Express!' });
});

// Iniciamos el servidor
app.listen(port, () => {

console.log(`Servidor escuchando en http://localhost:${port}`);
});