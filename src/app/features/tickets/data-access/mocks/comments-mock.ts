import { Comment } from "../../../../shared/models/comment.model";

// Autogeneramos comentarios para los 60 tickets
export const mockComments: Comment[] = [];

const authors = ['Juan', 'Maria', 'Carlos', 'Ana', 'Pedro'];
const messages = [
  'Se está trabajando en el ticket',
  'Revisado, pendiente aprobación',
  'Ticket en progreso',
  'Esperando respuesta del cliente',
  'Resuelto, cerrar ticket'
];

let idCounter = 1;

for (let ticketId = 1; ticketId <= 60; ticketId++) {
  // Cada ticket tendrá 1 a 3 comentarios
  const numComments = Math.floor(Math.random() * 3) + 1;

  for (let i = 0; i < numComments; i++) {
    const author = authors[Math.floor(Math.random() * authors.length)];
    const message = messages[Math.floor(Math.random() * messages.length)];

    // Creamos una fecha simulando que los comentarios fueron hechos después de la creación del ticket
    const createdAt = new Date(2026, 2, Math.floor(Math.random() * 10) + 1, Math.floor(Math.random() * 24), Math.floor(Math.random() * 60)).toISOString();

    mockComments.push({
      id: idCounter++,
      ticketId,
      author,
      message,
      createdAt
    });
  }
}