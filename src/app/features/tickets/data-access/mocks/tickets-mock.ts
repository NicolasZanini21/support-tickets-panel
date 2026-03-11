import { Ticket, TicketCategory } from '../../../../shared/models/ticket.model';
import { Comment } from "../../../../shared/models/comment.model";

export const mockTickets: Ticket[] = [
  { id: 1, title: 'Ticket 1', description: 'Descripción del ticket 1', status: 'OPEN', priority: 'HIGH', category: 'TECH', assignee: 'Juan', createdAt: '2026-03-01T10:00:00Z', updatedAt: '2026-03-01T10:30:00Z' },
  { id: 2, title: 'Ticket 2', description: 'Descripción del ticket 2', status: 'IN_PROGRESS', priority: 'MEDIUM', category: 'BILLING', assignee: 'Maria', createdAt: '2026-03-01T11:00:00Z', updatedAt: '2026-03-01T11:45:00Z' },
  { id: 3, title: 'Ticket 3', description: 'Descripción del ticket 3', status: 'DONE', priority: 'LOW', category: 'OTHER', assignee: 'Carlos', createdAt: '2026-03-01T12:00:00Z', updatedAt: '2026-03-01T13:00:00Z' },
  { id: 4, title: 'Ticket 4', description: 'Descripción del ticket 4', status: 'OPEN', priority: 'MEDIUM', category: 'TECH', assignee: 'Ana', createdAt: '2026-03-02T09:00:00Z', updatedAt: '2026-03-02T09:20:00Z' },
  { id: 5, title: 'Ticket 5', description: 'Descripción del ticket 5', status: 'IN_PROGRESS', priority: 'HIGH', category: 'BILLING', assignee: 'Luis', createdAt: '2026-03-02T10:00:00Z', updatedAt: '2026-03-02T10:50:00Z' },
  { id: 6, title: 'Ticket 6', description: 'Descripción del ticket 6', status: 'DONE', priority: 'MEDIUM', category: 'OTHER', assignee: 'Sofia', createdAt: '2026-03-02T11:00:00Z', updatedAt: '2026-03-02T11:30:00Z' },
  { id: 7, title: 'Ticket 7', description: 'Descripción del ticket 7', status: 'OPEN', priority: 'LOW', category: 'TECH', assignee: 'Juan', createdAt: '2026-03-03T08:00:00Z', updatedAt: '2026-03-03T08:25:00Z' },
  { id: 8, title: 'Ticket 8', description: 'Descripción del ticket 8', status: 'IN_PROGRESS', priority: 'MEDIUM', category: 'BILLING', assignee: 'Maria', createdAt: '2026-03-03T09:15:00Z', updatedAt: '2026-03-03T09:45:00Z' },
  { id: 9, title: 'Ticket 9', description: 'Descripción del ticket 9', status: 'DONE', priority: 'HIGH', category: 'OTHER', assignee: 'Carlos', createdAt: '2026-03-03T10:30:00Z', updatedAt: '2026-03-03T11:00:00Z' },
  { id: 10, title: 'Ticket 10', description: 'Descripción del ticket 10', status: 'OPEN', priority: 'MEDIUM', category: 'TECH', assignee: 'Ana', createdAt: '2026-03-03T11:45:00Z', updatedAt: '2026-03-03T12:10:00Z' },
  // ... genera el mismo patrón hasta 60 tickets
];

// Generar tickets 11-60 automáticamente con un script puede ayudar
for (let i = 11; i <= 60; i++) {
  const statuses = ['OPEN', 'IN_PROGRESS', 'DONE'];
  const priorities = ['LOW', 'MEDIUM', 'HIGH'];
  const categories: TicketCategory[] = ['TECH','BILLING','OTHER'];
  const assignees = ['Juan','Maria','Carlos','Ana','Luis','Sofia'];

  mockTickets.push({
    id: i,
    title: `Ticket ${i}`,
    description: `Descripción del ticket ${i}`,
    status: statuses[i % statuses.length] as 'OPEN' | 'IN_PROGRESS' | 'DONE',
    priority: priorities[i % priorities.length] as 'LOW' | 'MEDIUM' | 'HIGH',
    category: categories[i % categories.length],
    assignee: assignees[i % assignees.length],
    createdAt: `2026-03-${String((i % 28) + 1).padStart(2,'0')}T08:00:00Z`,
    updatedAt: `2026-03-${String((i % 28) + 1).padStart(2,'0')}T12:00:00Z`,
  });
}

// Comentarios mock
export const mockComments: Comment[] = [];

mockTickets.forEach(ticket => {
  mockComments.push({
    id: mockComments.length + 1,
    ticketId: ticket.id,
    author: ['Juan','Maria','Carlos','Ana'][ticket.id % 4],
    message: `Comentario inicial del ticket ${ticket.id}`,
    createdAt: ticket.createdAt
  });

  // Añadir un segundo comentario para algunos tickets
  if (ticket.id % 5 === 0) {
    mockComments.push({
      id: mockComments.length + 1,
      ticketId: ticket.id,
      author: ['Luis','Sofia'][ticket.id % 2],
      message: `Segundo comentario del ticket ${ticket.id}`,
      createdAt: ticket.updatedAt
    });
  }
});