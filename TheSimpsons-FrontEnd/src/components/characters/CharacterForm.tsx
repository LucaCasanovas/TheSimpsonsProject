import { useState, useEffect } from 'react';
import type { Character } from '../../types/Character';
import './CharacterForm.css';

interface CharacterFormProps {
  character?: Character;
  onSubmit: (character: Omit<Character, 'id'> | Character) => Promise<void>;
  onCancel: () => void;
  isEditing?: boolean;
}

export const CharacterForm = ({ character, onSubmit, onCancel, isEditing = false }: CharacterFormProps) => {
  const [formData, setFormData] = useState<Omit<Character, 'id'>>({
    name: '',
    age: undefined,
    occupation: '',
    birthdate: '',
    description: '',
    phrases: '',
    imageURL: '',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (character) {
      setFormData({
        name: character.name || '',
        age: character.age,
        occupation: character.occupation || '',
        birthdate: character.birthdate || '',
        description: character.description || '',
        phrases: character.phrases || '',
        imageURL: character.imageURL || '',
      });
    }
  }, [character]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'age' ? (value === '' ? undefined : parseInt(value)) : value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!formData.name.trim()) {
      setError('El nombre es requerido');
      return;
    }

    try {
      setLoading(true);
      if (isEditing && character?.id) {
        await onSubmit({ ...formData, id: character.id });
      } else {
        await onSubmit(formData);
      }
    } catch (err) {
      setError('Error al guardar el personaje. Por favor, intenta de nuevo.');
      console.error('Error saving character:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form className="character-form" onSubmit={handleSubmit}>
      <h2 className="character-form__title">
        {isEditing ? 'Editar Personaje' : 'Nuevo Personaje'}
      </h2>

      {error && (
        <div className="character-form__error">
          <p>{error}</p>
        </div>
      )}

      <div className="character-form__field">
        <label htmlFor="name" className="character-form__label">
          Nombre <span className="character-form__required">*</span>
        </label>
        <input
          type="text"
          id="name"
          name="name"
          value={formData.name}
          onChange={handleChange}
          className="character-form__input"
          required
          maxLength={100}
        />
      </div>

      <div className="character-form__field">
        <label htmlFor="age" className="character-form__label">
          Edad
        </label>
        <input
          type="number"
          id="age"
          name="age"
          value={formData.age || ''}
          onChange={handleChange}
          className="character-form__input"
          min="0"
        />
      </div>

      <div className="character-form__field">
        <label htmlFor="occupation" className="character-form__label">
          Ocupación
        </label>
        <input
          type="text"
          id="occupation"
          name="occupation"
          value={formData.occupation}
          onChange={handleChange}
          className="character-form__input"
          maxLength={150}
        />
      </div>

      <div className="character-form__field">
        <label htmlFor="birthdate" className="character-form__label">
          Fecha de Nacimiento
        </label>
        <input
          type="date"
          id="birthdate"
          name="birthdate"
          value={formData.birthdate}
          onChange={handleChange}
          className="character-form__input"
        />
      </div>

      <div className="character-form__field">
        <label htmlFor="imageURL" className="character-form__label">
          URL de la Imagen
        </label>
        <input
          type="url"
          id="imageURL"
          name="imageURL"
          value={formData.imageURL}
          onChange={handleChange}
          className="character-form__input"
          maxLength={255}
        />
      </div>

      <div className="character-form__field">
        <label htmlFor="description" className="character-form__label">
          Descripción
        </label>
        <textarea
          id="description"
          name="description"
          value={formData.description}
          onChange={handleChange}
          className="character-form__textarea"
          rows={4}
        />
      </div>

      <div className="character-form__field">
        <label htmlFor="phrases" className="character-form__label">
          Frases Célebres
        </label>
        <textarea
          id="phrases"
          name="phrases"
          value={formData.phrases}
          onChange={handleChange}
          className="character-form__textarea"
          rows={3}
        />
      </div>

      <div className="character-form__actions">
        <button
          type="button"
          onClick={onCancel}
          className="character-form__button character-form__button--cancel"
          disabled={loading}
        >
          Cancelar
        </button>
        <button
          type="submit"
          className="character-form__button character-form__button--submit"
          disabled={loading}
        >
          {loading ? 'Guardando...' : isEditing ? 'Actualizar' : 'Crear'}
        </button>
      </div>
    </form>
  );
};

