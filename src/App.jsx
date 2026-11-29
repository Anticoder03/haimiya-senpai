import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import Chapters from './pages/Chapters'
import Reader from './pages/Reader'
import About from './pages/About'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="chapters" element={<Chapters />} />
        <Route path="reader/:chapterId" element={<Reader />} />
        <Route path="about" element={<About />} />
      </Route>
    </Routes>
  )
}

export default App