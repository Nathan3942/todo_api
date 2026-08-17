//pool de requete
const { Pool } = require('pg');
//injection .env dans process .env
require('dotenv').config();

//definie les variable depuis le .env
const pool = new Pool({
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    host: process.env.DB_HOST,
    port: process.env.DB_PORT,
});

//export le pool pour les autre fichier
module.exports = pool;

//test
// pool.query('SELECT NOW()', (err, res) => {
//     if (err) {
//         console.error('Erreur de connexion :', err);
//     } else {
//         console.log('Connexion réussie ! Heure serveur :', res.rows[0].now);
//     }
//     pool.end();
// });