import { ChevronLeft } from "lucide-react"
import { useEffect, useState } from "react"
import { useNavigate, useParams } from "react-router-dom"
import Api from "../lib/Api"

const ViewPage = () => {
  const [note, setNote] = useState({
    title: "",
    description: "",
  })
  const [loading, setLoading] = useState(false)

  const navigate = useNavigate()
  const { id } = useParams()

  useEffect(() => {
    const fetchNote = async () => {
      try {
        setLoading(true)
        const response = await Api.get(`/notes/${id}`)
        setNote({
          title: response.data.title || "",
          description: response.data.description || "",
        })
      } catch (error) {
        console.log(error)
      } finally {
        setLoading(false)
      }
    }
    fetchNote()
  }, [id])

  const handleSubmit = async () => {
    try {
      await Api.put(`/notes/${id}`, note)
      navigate("/")
    } catch (error) {
      console.log(error)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white flex items-center justify-center">
      <div className="w-full max-w-2xl px-4">
        <div className="bg-gray-900/80 backdrop-blur-lg p-6 md:p-8 rounded-2xl shadow-2xl border border-gray-700">

          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <ChevronLeft
              onClick={() => navigate("/")}
              className="w-10 h-10 p-2 rounded-full bg-gray-800 hover:bg-green-600 transition cursor-pointer"
            />

            <h1 className="text-2xl md:text-3xl font-bold text-green-400">
              ✏️ Edit Note
            </h1>
          </div>

          {/* Form */}
          <form className="space-y-5">
            <div>
              <label className="block text-sm mb-1 text-gray-400">
                Title
              </label>
              <input
                type="text"
                value={note.title}
                onChange={(e) =>
                  setNote({ ...note, title: e.target.value })
                }
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 focus:ring-2 focus:ring-green-500 outline-none"
              />
            </div>

            <div>
              <label className="block text-sm mb-1 text-gray-400">
                Content
              </label>
              <textarea
                value={note.description}
                onChange={(e) =>
                  setNote({ ...note, description: e.target.value })
                }
                rows={5}
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 focus:ring-2 focus:ring-green-500 outline-none resize-none"
              />
            </div>

            <button
              type="button"
              onClick={handleSubmit}
              disabled={loading}
              className="w-full bg-gradient-to-r from-green-500 to-emerald-600 text-white font-semibold text-lg py-3 rounded-xl hover:-translate-y-1 transition"
            >
              {loading ? "Saving..." : "Update Note 💾"}
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}

export default ViewPage
