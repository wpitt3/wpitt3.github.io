import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home.jsx'
import BoardGame from './pages/BoardGame.jsx'
import Ner from './pages/Ner.jsx'
import Football from './pages/Football.jsx'
import Hangman from './pages/Hangman.jsx'
import NotFound from './pages/NotFound.jsx'
import Thesis from "./pages/Thesis";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/thesis" element={<Thesis />} />
      <Route path="/board-game" element={<BoardGame />} />
      <Route path="/football" element={<Football />} />
      <Route path="/ner" element={<Ner />} />
      <Route path="/hangman" element={<Hangman />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  )
}
