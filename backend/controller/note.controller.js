import Note from "../models/note.model.js";
 
//get all note
export const getAllNotes = async (req, res) => {
    try {
        const notes = await Note.find().sort({createdAt:-1});
        res.status(200).json(notes);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
}
//create Note
export const createNote = async (req, res) => {
    if(!req.body.title || !req.body.description){
        return res.status(400).json({ error: "All fields are required" });
    }
    try {
        const note = await Note.create(req.body);
        res.status(201).json(note);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

//get single note
export const getNote =async(req,res)=>{
    try {
        const note = await Note.findById(req.params.id);
        res.status(200).json(note);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
}

//update note
export const updateNote =async(req,res)=>{
    try {
        const note = await Note.findByIdAndUpdate(req.params.id,req.body,{new:true});
        res.status(200).json(note);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
}

//delete note
export const deleteNote =async(req,res)=>{
    try {
        const note = await Note.findByIdAndDelete(req.params.id);
        res.status(200).json("Note deleted successfully");
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
}


