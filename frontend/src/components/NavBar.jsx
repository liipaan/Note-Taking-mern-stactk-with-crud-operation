import React from 'react'
import {Link} from "react-router-dom"
import { Plus } from "lucide-react"
const NavBar = () => {
  return (
    <nav className="bg-gray-800 text-white py-4">
      <div className="container mx-auto max-w-4xl flex justify-between items-center px-4">
        
        {/* App Title */}
        <h1 className="text-xl font-semibold text-center text-green-600">Notes App</h1>

        {/* Navigation Links */}
        <div className="flex items-center gap-4">
          <Link
            to="/create"
            className="bg-green-600 px-4 py-2 rounded hover:bg-green-700 transition"
          >
            <span className='flex items-center gap-2'>
              <Plus className="w-5 h-5" />
               Add New
            </span>
          </Link>
        </div>

      </div>
    </nav>
  );
};



export default NavBar