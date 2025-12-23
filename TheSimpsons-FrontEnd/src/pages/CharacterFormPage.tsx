import { useNavigate, useParams } from 'react-router-dom';
import { useEffect, useState } from 'react';
import type { Character } from '../types/Character';
import { characterService } from '../services/characterService';
import { CharacterForm } from '../components/characters/CharacterForm';
import './CharacterFormPage.css';

export const CharacterFormPage = () => {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const [character, setCharacter] = useState<Character | null>(null);
  const [loading, setLoading] = useState(false);
  const isEditing = !!id;

  useEffect(() => {
    if (isEditing && id) {
      loadCharacter(parseInt(id));
    }
  }, [id, isEditing]);

  const loadCharacter = async (characterId: number) => {
    try {
      setLoading(true);
      const data = await characterService.getById(characterId);
      setCharacter(data);
    } catch (err) {
      console.error('Error loading character:', err);
      navigate('/characters');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (characterData: Omit<Character, 'id'> | Character) => {
    if (isEditing && id) {
      await characterService.update(parseInt(id), characterData);
    } else {
      await characterService.create(characterData as Omit<Character, 'id'>);
    }
    navigate('/characters');
  };

  const handleCancel = () => {
    navigate('/characters');
  };

  if (loading) {
    return (
      <div className="character-form-page">
        <div className="character-form-page__loading">
          <p>Cargando...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="character-form-page">
      <div className="character-form-page__header">
        <button
          className="character-form-page__back-button"
          onClick={() => navigate('/characters')}
        >
          ← Volver a personajes
        </button>
      </div>

      <div className="character-form-page__content">
        <CharacterForm
          character={character || undefined}
          onSubmit={handleSubmit}
          onCancel={handleCancel}
          isEditing={isEditing}
        />
      </div>
    </div>
  );
};

