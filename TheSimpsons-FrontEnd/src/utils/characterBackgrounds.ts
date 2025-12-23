// Función para obtener una imagen de fondo aleatoria basada en el ID del personaje
export const getCharacterBackground = (characterId?: number): string => {
  // Array de imágenes de fondo temáticas de Los Simpsons
  // Puedes agregar más imágenes aquí
  const backgrounds = [
    '/backgrounds/simpsons-bg-1.jpg',
    '/backgrounds/simpsons-bg-2.jpg',
    '/backgrounds/simpsons-bg-3.jpg',
    '/backgrounds/simpsons-bg-4.jpg',
    '/backgrounds/simpsons-bg-5.jpg',
  ];
  
  // Si hay un ID, usarlo para consistencia (mismo personaje = misma imagen)
  if (characterId !== undefined) {
    return backgrounds[characterId % backgrounds.length];
  }
  
  // Si no hay ID, imagen aleatoria
  return backgrounds[Math.floor(Math.random() * backgrounds.length)];
};

// Función para obtener un color de acento basado en el ID (para efectos visuales)
export const getCharacterAccentColor = (characterId?: number): string => {
  const colors = [
    '#FFD90F', // Amarillo
    '#4A90E2', // Azul
    '#FF6B00', // Naranja
    '#8B5CF6', // Púrpura
    '#EC4899', // Rosa
    '#10B981', // Verde
    '#6B2C91', // Púrpura oscuro
    '#EF4444', // Rojo
    '#00D4FF', // Cyan
    '#FF1744', // Rojo vibrante
    '#00E676', // Verde esmeralda
    '#FF9100', // Naranja oscuro
    '#E91E63', // Rosa magenta
    '#3F51B5', // Azul índigo
    '#9C27B0', // Púrpura
    '#F44336', // Rojo coral
  ];
  
  if (characterId !== undefined) {
    return colors[characterId % colors.length];
  }
  
  return colors[Math.floor(Math.random() * colors.length)];
};

