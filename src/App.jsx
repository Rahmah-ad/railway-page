import { Routes, Route } from "react-router-dom"
import Navbar from "./components/Navbar"
import Home from "./components/Home"
import Register from "./components/Register"
import HomePage from "./components/Homepage"

function App() {
  return (
    <div className="h-screen">
      <Navbar />
      <Home />
      <Routes>
        <Route path="/register" element={<Register />} />
        <Route path="/home" element={<HomePage />} />
      </Routes>
    </div>
  )
}

export default App
