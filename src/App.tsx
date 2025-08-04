import { Routes, Route } from "react-router-dom"
import HomePage from "./pages/HomePage"
import DoctorsPage from "./pages/DoctorsPage"

function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/doctors" element={<DoctorsPage />} />
    </Routes>
  )
}

export default App
