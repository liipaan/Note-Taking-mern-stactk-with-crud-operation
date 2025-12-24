import { Edit2Icon, Trash2Icon } from "lucide-react"
import moment from "moment"
import { Link } from "react-router-dom"
const NoteCard = ({note,onDelete}) => {
  
  return (
   <div className="bg-gray-800 p-5 rounded-xl shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300 border border-gray-700">
      
      {/* Header */}
      <div className="flex justify-between items-center mb-3">
        <h2 className="text-lg font-semibol truncate text-green-500">
          {note.title}
        </h2>
        <span className="text-xs text-gray-400">
          {moment(note.createdAt).format("DD/MM/YYYY")}
        </span>
      </div>

      {/* Content */}
      <p className="text-sm text-gray-300 line-clamp-3 mb-4">
        {note.description}
      </p>

      {/* Actions */}
      <div className="flex justify-between gap-3 text-sm">
        <button className="text-green-400 hover:text-green-500">
         <Link to={`/edit/${note._id}`}>
           <Edit2Icon/>
         </Link>
        </button>
        <button onClick={()=>onDelete(note._id)} className="text-red-400 hover:text-red-500">
          <Trash2Icon/>
        </button>
      </div>
    </div>
  )
}

export default NoteCard