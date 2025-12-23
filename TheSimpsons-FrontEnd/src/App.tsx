import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { HomePage } from './pages/HomePage';
import { CharactersPage } from './pages/CharactersPage';
import { CharacterDetailPage } from './pages/CharacterDetailPage';
import { CharacterFormPage } from './pages/CharacterFormPage';
import './App.css';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/characters" element={<CharactersPage />} />
        <Route path="/characters/new" element={<CharacterFormPage />} />
        <Route path="/characters/:id" element={<CharacterDetailPage />} />
        <Route path="/characters/:id/edit" element={<CharacterFormPage />} />
      </Routes>
    </Router>
  );
}

export default App;
