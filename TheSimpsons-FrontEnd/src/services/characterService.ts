import type { Character } from '../types/Character';
import { API_BASE_URL, API_ENDPOINTS } from '../config/api';

const CHARACTERS_URL = `${API_BASE_URL}${API_ENDPOINTS.characters}`;

export const characterService = {

  getAll: async (): Promise<Character[]> => {
    const response = await fetch(CHARACTERS_URL);
    if (!response.ok) {
      throw new Error('Error al obtener los personajes');
    }
    return response.json();
  },

  getById: async (id: number): Promise<Character> => {
    const response = await fetch(`${CHARACTERS_URL}/${id}`);
    if (!response.ok) {
      throw new Error('Error al obtener el personaje');
    }
    return response.json();
  },

  create: async (character: Omit<Character, 'id'>): Promise<Character> => {
    const response = await fetch(CHARACTERS_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(character),
    });
    if (!response.ok) {
      throw new Error('Error al crear el personaje');
    }
    return response.json();
  },

  update: async (id: number, character: Partial<Character>): Promise<Character> => {
    const response = await fetch(`${CHARACTERS_URL}/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(character),
    });
    if (!response.ok) {
      throw new Error('Error al actualizar el personaje');
    }
    return response.json();
  },

  delete: async (id: number): Promise<void> => {
    const response = await fetch(`${CHARACTERS_URL}/${id}`, {
      method: 'DELETE',
    });
    if (!response.ok) {
      throw new Error('Error al eliminar el personaje');
    }
  },
};

