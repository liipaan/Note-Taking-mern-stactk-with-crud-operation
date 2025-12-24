
import NavBar from '../components/NavBar'
import { Link } from 'react-router-dom'
import{useState,useEffect} from 'react'
import { Plus } from 'lucide-react';
import Note from '../components/Note'
const HomePage = () => {
  const [isOpen,setOpen]=useState(false)
  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <NavBar />

      <div className="container mx-auto max-w-4xl px-4 py-10">
        
        {/* Hero Section */}
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold mb-4">
            Welcome to Notes App 📝
          </h1>
          <p className="text-gray-400">
            Save, manage, and organize your notes easily.
          </p>
        </div>

        {/* Action Button */}
      
        <Note/>
      </div>
    </div>
  );
};


export default HomePage