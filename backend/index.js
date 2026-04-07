import express from 'express';
import cors from 'cors';
import notesRouter from './route/notes.js';
import { auth } from './middleware/auth.js';
import { connectDB } from './config/db.js';
import dotenv from 'dotenv';
import { rateLimiter } from './middleware/rateLimiter.js';

dotenv.config();

const app= express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({extended: true}));

app.use(rateLimiter)


app.use('/api/notes', auth, notesRouter);

connectDB().then(()=>{
    console.log("Connected to MongoDB");
    app.listen(5000, ()=>{
        console.log("Server running on port 5000")
    })
}).catch((error)=>{
    console.error("Error connecting to MongoDB", error);
}   );



