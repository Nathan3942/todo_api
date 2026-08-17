

const express = require('express');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

//permet d'extraire le body des requete
app.use(express.json());    

//donne les route definie avec le prefix /todos
const todosRouter = require('./routes/todos');
app.use('/todos', todosRouter);

//definie la route pour les get sur / et remplie req et res
app.get('/', (req, res) =>{
    res.json({ message: 'Todo API en ligne' });
});

//ecoute sur port donnee
app.listen(PORT, () => {
    console.log(`Serveur démarré sur http://localhost:${PORT}`);
})