import Note from "../model/note.js";


export const createNoteService= async(noteData)=>{
    const note= new Note(noteData);
    await note.save();
    return note;
}

export const getNotesService= async()=>{
    const notes= await Note.find({}, {createdAt:0, updatedAt:0, __v:0});
    return notes;
}

export const getNoteByIdService= async(noteId)=>{
    const note= await Note.findById(noteId, {createdAt:0, updatedAt:0, __v:0});
    return note;
}

export const updateNoteService= async(noteId, noteData)=>{
    const note= await Note.findByIdAndUpdate(noteId, noteData, {new:true});
    return note;
}

export const deleteNoteService= async(noteId)=>{
    await Note.findByIdAndDelete(noteId);
}