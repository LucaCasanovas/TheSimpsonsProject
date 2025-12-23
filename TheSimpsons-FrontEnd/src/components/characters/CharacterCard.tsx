import type { Character } from '../../types/Character';
import './CharacterCard.css';

interface CharacterCardProps {
  character: Character;
  onClick: () => void;
}

export const CharacterCard = ({ character, onClick }: CharacterCardProps) => {
  return (
    <div className="character-card" onClick={onClick}>
      {character.imageURL && (
        <div className="character-card__image">
          <img src={character.imageURL} alt={character.name} />
        </div>
      )}
      <div className="character-card__content">
        <h3 className="character-card__name">{character.name}</h3>
        {character.occupation && (
          <p className="character-card__occupation">{character.occupation}</p>
        )}
        {character.age && (
          <p className="character-card__age">{character.age} años</p>
        )}
      </div>
    </div>
  );
};

