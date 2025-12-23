// Función para obtener un color aleatorio basado en el ID del personaje
export const getCharacterColor = (characterId?: number): string => {
  // Paleta de colores vibrantes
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
  
  // Si hay un ID, usarlo para consistencia (mismo personaje = mismo color)
  if (characterId !== undefined) {
    return colors[characterId % colors.length];
  }
  
  // Si no hay ID, color aleatorio
  return colors[Math.floor(Math.random() * colors.length)];
};

