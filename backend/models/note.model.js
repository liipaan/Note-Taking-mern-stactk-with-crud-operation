import mongoose from "mongoose";


const NoteSchema = new mongoose.Schema({
    title: String,
    description: String,
    
},{timestamps:true});

const Note = mongoose.model("Note", NoteSchema);

export default Note;
