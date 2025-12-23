export type Character = {
  id?: number;              // Opcional al crear, requerido al actualizar
  name: string;             // Requerido, máximo 100 caracteres
  age?: number;             // Opcional
  occupation?: string;      // Opcional, máximo 150 caracteres
  birthdate?: string;       // Formato: "YYYY-MM-DD" (LocalDate)
  description?: string;     // Opcional, texto largo
  phrases?: string;         // Opcional, texto largo
  imageURL?: string;        // Opcional, máximo 255 caracteres
}

