import type { Character } from '../../types/Character';
import './CharacterDetail.css';

interface CharacterDetailProps {
  character: Character;
}

export const CharacterDetail = ({ character }: CharacterDetailProps) => {
  return (
    <div className="character-detail">
      <div className="character-detail__header">
        {character.imageURL && (
          <div className="character-detail__image">
            <img src={character.imageURL} alt={character.name} />
          </div>
        )}
        <div className="character-detail__info">
          <h1 className="character-detail__name">{character.name}</h1>
          {character.occupation && (
            <p className="character-detail__occupation">
              <strong>Ocupación:</strong> {character.occupation}
            </p>
          )}
          {character.age && (
            <p className="character-detail__age">
              <strong>Edad:</strong> {character.age} años
            </p>
          )}
          {character.birthdate && (
            <p className="character-detail__birthdate">
              <strong>Fecha de nacimiento:</strong> {character.birthdate}
            </p>
          )}
        </div>
      </div>

      {character.description && (
        <div className="character-detail__section">
          <h2>Descripción</h2>
          <p>{character.description}</p>
        </div>
      )}

      {character.phrases && (
        <div className="character-detail__section">
          <h2>Frases célebres</h2>
          <p className="character-detail__phrases">{character.phrases}</p>
        </div>
      )}
    </div>
  );
};

