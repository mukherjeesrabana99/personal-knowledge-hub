import express from 'express';
import { createNote, deleteNote, getNoteById, getNotes, updateNote } from '../controller/notes.js';

const notesRouter = express.Router();

notesRouter.get('/', getNotes)
notesRouter.post('/', createNote)
notesRouter.get('/:id', getNoteById)
notesRouter.put('/:id', updateNote)
notesRouter.delete('/:id', deleteNote)


export default notesRouter;