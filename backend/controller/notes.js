import { createNoteService, deleteNoteService, getNoteByIdService, getNotesService, updateNoteService } from "../service/note.js";


export const getNotes=async(req, res)=>{
    try{
        const notes= await getNotesService();
        res.status(200).json({message:"Notes retrieved successfully", notes});
    } catch (error) {
        res.status(500).json({message:"Error retrieving notes", error});
    }
}

export const getNoteById=async(req, res)=>{
    try{
        const note= await getNoteByIdService(req.params.id);
        res.status(200).json({message:"Note retrieved successfully", note});
    } catch (error) {
        res.status(500).json({message:"Error retrieving note", error});
    }
}


export const createNote=async(req, res)=>{
    try{
        const note= await createNoteService(req.body);
        res.status(201).json({message:"Note created successfully", note});
    } catch (error) {
        res.status(500).json({message:"Error creating note", error});
    }
}

export const updateNote=async(req, res)=>{
    try{
        const note= await updateNoteService(req.params.id, req.body);
        res.status(200).json({message:"Note updated successfully", note});
    } catch (error) {
        res.status(500).json({message:"Error updating note", error});
    }   
}

export const deleteNote= async(req, res)=>{
    try{
        await deleteNoteService(req.params.id);
        res.status(200).json({message:"Note deleted successfully"});
    }catch (error) {    
        res.status(500).json({message:"Error deleting note", error});
    }
}