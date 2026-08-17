

const { z } = require('zod');

const createTodoSchema = z.object({
    title: z.string().trim().min(1, 'The title is mandatory').max(255),
});

const updateTodoSchema = z.object({
    title: z.string().trim().min(1, 'The title is mandatory').max(255).optional(),
    is_done: z.boolean().optional(),
});

module.exports = { createTodoSchema, updateTodoSchema };