
const express = require('express');
const router = express.Router();
const pool = require('../db');

//async execution en parallele, non bloquant
//await pause execution et attend reponse

// GET /todos recuper toutes les taches
router.get('/', async (req, res) => {
    try {
        const result = await pool.query('SELECT * FROM todos ORDER BY created_at DESC');
        res.json(result.rows);
        console.log(`Get ok sur ${req.body}`);
    } catch (err) {
        console.log(err);
        res.status(500).json({ error: 'Error server' });
    }
});

// GET /todos/:id recuper tache precsie
router.get('/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const result = await pool.query('SELECT * FROM todos WHERE id = $1', [id]);

        if (result.rows.length === 0) {
            return res.status(404).json({ error: 'Task not found' });
        }

        res.json(result.rows[0]);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Error server' });
    }
});


// POST /todos cree une tache
const { createTodoSchema, updateTodoSchema } = require('../validation/todoSchema');

router.post('/', async (req, res) => {

    const parseResult = createTodoSchema.safeParse(req.body);

    if (!parseResult.success)
        return (res.status(400).json({ error: parseResult.error.issues[0].message }));

    try {
        
        const { title } = parseResult.data;
        const result = await pool.query(
            'INSERT INTO todos (title) VALUES ($1) RETURNING *',
            [title]
        );
        res.status(201).json(result.rows[0]);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Error server' });
    }
});

//old without zod
// router.post('/', async (req, res) => {
//     try {
//         const { title } = req.body;

//         if (!title || title.trim() === '')
//             return res.status(400).json({ error: 'The title is mandatory'});

//         const result = await pool.query(
//             'INSERT INTO todos (title) VALUES ($1) RETURNING *',
//             [title]
//         );

//         res.status(201).json(result.rows[0]);
//     } catch (err) {
//         console.error(err);
//         res.status(500).json({ error: 'Error server' });
//     }
// });

// PUT /todos/:id delete une tache
router.put('/:id', async (req, res) => {

    const parseResult = updateTodoSchema.safeParse(req.body);

    if (!parseResult.success)
        return res.status(400).json({ error: parseResult.error.issues[0].message });

    try {
        const { id } = req.params;
        const { title, is_done } = parseResult.data;

        const result = await pool.query(
            'UPDATE todos SET title = COALESCE($1::text, title), is_done = COALESCE($2::boolean, is_done) WHERE id = $3 RETURNING *',
            [title, is_done, id]
        );

        if (result.rows.length === 0)
            return res.status(404).json({ error: 'Task not found' });

        res.json(result.rows[0]);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Error server' }); 
    }
});

// DELETE /todos/:id
router.delete('/:id', async (req, res) => {
    
    try {
        const { id } = req.params;
        const result = await pool.query(
            'DELETE FROM todos WHERE id = $1 RETURNING *',
            [id]
        );

        if (result.rows.length === 0)
            return res.status(404).json({ error: 'Task not found' });

        res.status(204).send();

    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Error server' });
    }
});


module.exports = router;