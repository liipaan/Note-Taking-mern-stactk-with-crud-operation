import { useEffect, useState } from 'react'
import Api from '../lib/Api'
import NoteCard from './NoteCard'
const Note = () => {
const [notes,setNotes]=useState([])
useEffect(()=>{
    const fetchNotes=async()=>{
        const response=await Api.get('/notes')
        setNotes(response.data)
    }
    fetchNotes()
},[])
 const handleDelete=(id)=>{
  alert('Are you sure you want to delete this note?',)
    Api.delete(`/notes/${id}`)
   
    .then(()=>{
        setNotes((prevNotes)=>prevNotes.filter((note)=>note._id!==id))
    })
    .catch((err)=>{
        console.log(err)
    })
 }
  return (
   <div className="max-w-7xl mx-auto px-4 py-10">
  <div className="bg-gray-900">
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      
      {notes.map((note)=>(
        <NoteCard key={note._id} note={note} onDelete={handleDelete}/>
      ))}

    </div>
  </div>
</div>

  )
}

export default Note 