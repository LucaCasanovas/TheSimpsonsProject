import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import type { Character } from '../types/Character';
import { characterService } from '../services/characterService';
import { getCharacterBackground, getCharacterAccentColor } from '../utils/characterBackgrounds';
import './CharacterDetailPage.css';

export const CharacterDetailPage = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [character, setCharacter] = useState<Character | null>(null);
  const [allCharacters, setAllCharacters] = useState<Character[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [direction, setDirection] = useState(0);

  useEffect(() => {
    loadAllCharacters();
  }, []);

  useEffect(() => {
    if (id && allCharacters.length > 0) {
      loadCharacter(parseInt(id));
    }
  }, [id, allCharacters]);

  const loadAllCharacters = async () => {
    try {
      const data = await characterService.getAll();
      setAllCharacters(data);
    } catch (err) {
      console.error('Error loading all characters:', err);
    }
  };

  const loadCharacter = async (characterId: number) => {
    try {
      setLoading(true);
      setError(null);
      const data = await characterService.getById(characterId);
      setCharacter(data);
    } catch (err) {
      setError('Error al cargar el personaje. Por favor, intenta de nuevo.');
      console.error('Error loading character:', err);
    } finally {
      setLoading(false);
    }
  };

  const getCurrentIndex = (): number => {
    if (!character || !character.id) return -1;
    return allCharacters.findIndex(c => c.id === character.id);
  };

  const handlePrevious = () => {
    const currentIndex = getCurrentIndex();
    if (currentIndex > 0) {
      const prevCharacter = allCharacters[currentIndex - 1];
      if (prevCharacter?.id) {
        setDirection(-1);
        navigate(`/characters/${prevCharacter.id}`);
      }
    }
  };

  const handleNext = () => {
    const currentIndex = getCurrentIndex();
    if (currentIndex < allCharacters.length - 1) {
      const nextCharacter = allCharacters[currentIndex + 1];
      if (nextCharacter?.id) {
        setDirection(1);
        navigate(`/characters/${nextCharacter.id}`);
      }
    }
  };

  const handleDelete = async () => {
    if (!id || !character) return;
    
    if (!window.confirm(`¿Estás seguro de que quieres eliminar a ${character.name}?`)) {
      return;
    }

    try {
      await characterService.delete(parseInt(id));
      navigate('/characters');
    } catch (err) {
      setError('Error al eliminar el personaje. Por favor, intenta de nuevo.');
      console.error('Error deleting character:', err);
    }
  };

  const handleEdit = () => {
    if (id) {
      navigate(`/characters/${id}/edit`);
    }
  };

  const backgroundImage = character?.id ? getCharacterBackground(character.id) : getCharacterBackground();
  const accentColor = character?.id ? getCharacterAccentColor(character.id) : '#FFD90F';
  const currentIndex = getCurrentIndex();
  const hasPrevious = currentIndex > 0;
  const hasNext = currentIndex < allCharacters.length - 1;

  const slideVariants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 1000 : -1000,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
    },
    exit: (direction: number) => ({
      x: direction > 0 ? -1000 : 1000,
      opacity: 0,
    }),
  };

  return (
    <div 
      className="character-detail-page"
      style={{ 
        '--char-color': accentColor,
        '--bg-image': `url(${backgroundImage})`
      } as React.CSSProperties}
    >
      <div className="character-detail-page__header">
        <button
          className="character-detail-page__back-button"
          onClick={() => navigate('/characters')}
        >
          ← Volver a personajes
        </button>
        {!loading && !error && character && (
          <div className="character-detail-page__actions">
            <button
              className="character-detail-page__edit-button"
              onClick={handleEdit}
            >
              Editar
            </button>
            <button
              className="character-detail-page__delete-button"
              onClick={handleDelete}
            >
              Eliminar
            </button>
          </div>
        )}
      </div>

      <div className="character-detail-page__content">
        {loading && (
          <div className="character-detail-page__loading">
            <p>Cargando personaje...</p>
          </div>
        )}

        {error && (
          <div className="character-detail-page__error">
            <p>{error}</p>
            <button onClick={() => id && loadCharacter(parseInt(id))}>
              Reintentar
            </button>
          </div>
        )}

        <AnimatePresence mode="wait" custom={direction}>
          {!loading && !error && character && (
            <motion.div
              key={character.id}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{
                x: { type: 'spring', stiffness: 300, damping: 30 },
                opacity: { duration: 0.2 },
              }}
              className="character-detail-carousel"
            >
              
              <div className="character-detail-carousel__background-text">
                {character.name.toUpperCase()}
              </div>

              {/* Capa Media: Imagen del personaje */}
              {character.imageURL && (
                <div className="character-detail-carousel__image-container">
                  <img
                    src={character.imageURL}
                    alt={character.name}
                    className="character-detail-carousel__image"
                  />
                </div>
              )}

              {/* Capa Frontal: Información en tarjeta lateral */}
              <div className="character-detail-carousel__info-card">
                <h1 className="character-detail-carousel__name">{character.name}</h1>
                
                {character.occupation && (
                  <div className="character-detail-carousel__info-item">
                    <span className="character-detail-carousel__label">Ocupación</span>
                    <span className="character-detail-carousel__value">{character.occupation}</span>
                  </div>
                )}

                {character.age && (
                  <div className="character-detail-carousel__info-item">
                    <span className="character-detail-carousel__label">Edad</span>
                    <span className="character-detail-carousel__value">{character.age} años</span>
                  </div>
                )}

                {character.birthdate && (
                  <div className="character-detail-carousel__info-item">
                    <span className="character-detail-carousel__label">Fecha de nacimiento</span>
                    <span className="character-detail-carousel__value">{character.birthdate}</span>
                  </div>
                )}

                {character.description && (
                  <div className="character-detail-carousel__description">
                    <p>{character.description}</p>
                  </div>
                )}

                {character.phrases && (
                  <div className="character-detail-carousel__phrases">
                    <p className="character-detail-carousel__phrases-text">"{character.phrases}"</p>
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Botones de navegación */}
        {!loading && !error && character && (
          <>
            {hasPrevious && (
              <button
                className="character-detail-page__nav-button character-detail-page__nav-button--prev"
                onClick={handlePrevious}
                aria-label="Personaje anterior"
              >
                ←
              </button>
            )}
            {hasNext && (
              <button
                className="character-detail-page__nav-button character-detail-page__nav-button--next"
                onClick={handleNext}
                aria-label="Personaje siguiente"
              >
                →
              </button>
            )}
          </>
        )}
      </div>
    </div>
  );
};

