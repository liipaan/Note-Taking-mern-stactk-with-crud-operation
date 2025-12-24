import{Route,Routes}from "react-router-dom"
import HomePage from "./pages/HomePage"
import CreatePage from "./pages/CreatePage"
import ViewPage from "./pages/ViewPage"
const App = () => {
  return (
    <div>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/create" element={<CreatePage/>} />
        <Route path="/edit/:id" element={<ViewPage />} />
      </Routes>
    </div>
  )
}

export default App