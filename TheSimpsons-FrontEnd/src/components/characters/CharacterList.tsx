import type { Character } from '../../types/Character';
import { CharacterCard } from './CharacterCard';
import './CharacterList.css';

interface CharacterListProps {
  characters: Character[];
  onCharacterClick: (character: Character) => void;
}

export const CharacterList = ({ characters, onCharacterClick }: CharacterListProps) => {
  if (characters.length === 0) {
    return (
      <div className="character-list__empty">
        <p>No hay personajes disponibles</p>
      </div>
    );
  }

  return (
    <div className="character-list">
      {characters.map((character) => (
        <CharacterCard
          key={character.id}
          character={character}
          onClick={() => onCharacterClick(character)}
        />
      ))}
    </div>
  );
};

