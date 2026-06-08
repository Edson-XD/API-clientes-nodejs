const express = require('express');
const app = express();
const PORT = 3000;

const clientes = [
   {
    "id": "123",
    "nombre": "Juan Pérez",
    "telefono": "6677112233",
    "correo": "juan@correo.com",
    "domicilio": "Principal 123 Col. Centro",
    "credito": 5000,
    "activo": true
   },
   {
    "id": "124",
    "nombre": "María Hernandez",
    "telefono": "6677112864",
    "correo": "maria@correo.com",
    "domicilio": "Centro 123 Col. Sinaloa",
    "credito": 7000,
    "activo": true
   }
];

app.use(express.json());
app.get('/favicon.ico', (req, res) => res.status(204).end());

app.get('/creditos', (req, res) => {
    const creditosActivos = clientes.filter(cliente => cliente.activo === true);
    res.json(creditosActivos);
});

app.get('/creditos/:importe', (req, res) => {
    const importe = parseFloat(req.params.importe);
    
    if (isNaN(importe)) {
        return res.status(400).json({ error: "El importe debe ser un número válido." });
    }

    const creditosFiltrados = clientes.filter(cliente => 
        cliente.activo === true && cliente.credito > importe
    );
    
    res.json(creditosFiltrados);
});

app.get('/creditos-cliente/:id', (req, res) => {
    const id = req.params.id;
    
    const clienteEncontrado = clientes.filter(cliente => cliente.id === id);

    if (clienteEncontrado.length > 0) {
        res.json(clienteEncontrado);
    } else {
        res.status(404).json({ error: "No se encontró ningún cliente con ese ID." });
    }
});

app.get('/', (req, res) => {
    res.send('¡La API de créditos está funcionando! Visita /creditos para ver los datos.');
});

app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});