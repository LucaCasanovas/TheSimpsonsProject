import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import type { Character } from '../types/Character';
import { characterService } from '../services/characterService';
import { CharacterList } from '../components/characters/CharacterList';
import './CharactersPage.css';

export const CharactersPage = () => {
  const [characters, setCharacters] = useState<Character[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    loadCharacters();
  }, []);

  const loadCharacters = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await characterService.getAll();
      setCharacters(data);
    } catch (err) {
      setError('Error al cargar los personajes. Por favor, intenta de nuevo.');
      console.error('Error loading characters:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleCharacterClick = (character: Character) => {
    if (character.id) {
      navigate(`/characters/${character.id}`);
    }
  };

  return (
    <div className="characters-page">
      <div className="characters-page__header">
        <div className="characters-page__header-content">
          <button
            className="characters-page__back-button"
            onClick={() => navigate('/')}
          >
            ← Volver al inicio
          </button>
          <h1 className="characters-page__title">Personajes de Los Simpsons</h1>
          <button
            className="characters-page__create-button"
            onClick={() => navigate('/characters/new')}
          >
            + Nuevo Personaje
          </button>
        </div>
      </div>

      <div className="characters-page__content">
        {loading && (
          <div className="characters-page__loading">
            <p>Cargando personajes...</p>
          </div>
        )}

        {error && (
          <div className="characters-page__error">
            <p>{error}</p>
            <button onClick={loadCharacters}>Reintentar</button>
          </div>
        )}

        {!loading && !error && (
          <CharacterList
            characters={characters}
            onCharacterClick={handleCharacterClick}
          />
        )}
      </div>
    </div>
  );
};

