// server.js
const express = require('express');
const cors = require('cors');
const path = require('path');  
require('dotenv').config();

const loggerMiddleware = require('./middleware/logger');
const productRouter = require('./routes/productRoutes');

const app = express();
const PORT = process.env.PORT || 3000;

// Middlewares Globaux intégrés à Express (remplace body-parser)
app.use(cors());
app.use(express.json()); // Permet de parser le JSON reçu dans req.body

// Application de notre middleware personnalisé
app.use(loggerMiddleware);

// Sert la page HTML et les images du dossier client
app.use(express.static(path.join(__dirname, 'client')));

// Association du Routeur Classique avec le préfixe '/api'
app.use('/api', productRouter);

// Démarrage du serveur
app.listen(PORT, () => {
    console.log(`Serveur actif sur : http://localhost:${PORT}`);
});