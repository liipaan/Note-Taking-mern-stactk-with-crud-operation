import { ChevronLeft, Plus } from 'lucide-react'
import { useState } from 'react'
import { toast } from 'react-hot-toast'
import { useNavigate } from 'react-router-dom'
import Api from '../lib/Api'
const CreatePage = () => {
  const [title,setTitle]=useState('')
  const [description,setDescription]=useState('')
const [loading,setLoading]=useState(false)
const navigate=useNavigate()
  const handleSubmit= async(e)=>{
    e.preventDefault()
    if(!title.trim() || !description.trim()){
      toast.error('Please fill all fields')
      return
    }
    setLoading(true)
     try {
      await Api.post('/notes',{
        title:title.trim(),
         description:description.trim()
      })
      toast.success('Note created successfully')
      setLoading(false)
      setTitle('')
      setDescription('')
      navigate('/')     }
       catch (error) {
      setLoading(false)
      toast.error('Failed to create note')
     }

  }
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white flex items-center justify-center">
  <div className="w-full max-w-2xl px-4">
    <div className="bg-gray-900/80 backdrop-blur-lg p-6 md:p-8 rounded-2xl shadow-2xl border border-gray-700 transition-all duration-300 hover:shadow-green-500/20">

      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <ChevronLeft
          onClick={() => navigate("/")}
          className="w-10 h-10 p-2 rounded-full bg-gray-800 hover:bg-green-600 transition cursor-pointer"
        />

        <h1 className="text-2xl md:text-3xl font-bold flex items-center gap-2 text-green-400">
          <Plus className="w-6 h-6" />
          Add New Note
        </h1>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="space-y-5">
        {/* Title */}
        <div>
          <label className="block text-sm mb-1 text-gray-400">
            Title
          </label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Enter note title..."
            className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 focus:ring-2 focus:ring-green-500 focus:outline-none transition"
          />
        </div>

        {/* Content */}
        <div>
          <label className="block text-sm mb-1 text-gray-400">
            Content
          </label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={5}
            placeholder="Write your note here..."
            className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 focus:ring-2 focus:ring-green-500 focus:outline-none transition resize-none"
          />
        </div>

        {/* Button */}
        <button
          type="submit"
          className="w-full bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white font-semibold text-lg py-3 rounded-xl transition-all duration-300 transform hover:-translate-y-1"
        >
          Create Note ✨
        </button>
      </form>
    </div>
  </div>
</div>
  )
}

export default CreatePage