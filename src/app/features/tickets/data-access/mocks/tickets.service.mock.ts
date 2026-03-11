import { Injectable } from '@angular/core';
import { Observable, BehaviorSubject, of } from 'rxjs';
import { delay, shareReplay } from 'rxjs/operators';
import { Ticket } from '../../../../shared/models/ticket.model';
import { mockTickets } from './tickets-mock';
import { Comment } from '../../../../shared/models/comment.model';

@Injectable({ providedIn: 'root' })
export class TicketsServiceMock {

  private ticketsSubject = new BehaviorSubject<Ticket[]>(
    JSON.parse(localStorage.getItem('tickets') || 'null') || [...mockTickets]
  );

  tickets$ = this.ticketsSubject.asObservable();

  private saveTickets(tickets: Ticket[]) {
    localStorage.setItem('tickets', JSON.stringify(tickets));
  }

  // ----------------------
  // Obtener tickets con filtros y sort
  // ----------------------
  getTickets(params?: {
    search?: string;
    status?: string;
    priority?: string;
    category?: string;
    assignee?: string;
    sort?: 'updatedAt' | 'priority';
  }): Observable<Ticket[]> {

    let tickets = [...this.ticketsSubject.getValue()];

    // 🔹 filtros
    if (params?.search) {
      const search = params.search.toLowerCase();
      tickets = tickets.filter(t =>
        t.title.toLowerCase().includes(search) ||
        t.description.toLowerCase().includes(search)
      );
    }
    if (params?.status) tickets = tickets.filter(t => t.status === params.status);
    if (params?.priority) tickets = tickets.filter(t => t.priority === params.priority);
    if (params?.category) tickets = tickets.filter(t => t.category === params.category);
   if (params?.assignee) {
  const assignee = params.assignee.toLowerCase();
  tickets = tickets.filter(t =>
    t.assignee.toLowerCase().includes(assignee)
  );
}
   

    // 🔹 sort
    if (params?.sort === 'priority') {
      const order: Record<string, number> = { HIGH: 3, MEDIUM: 2, LOW: 1 };
      tickets.sort((a, b) => order[b.priority] - order[a.priority]);
    } else {
      tickets.sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime());
    }

    return of(tickets).pipe(delay(500));
    // Para cache opcional:
    // return this.cacheTickets(params, tickets);
  }

  // ----------------------
  // Obtener ticket por ID
  // ----------------------
  getTicketById(id: number): Observable<Ticket | undefined> {
    const ticket = this.ticketsSubject.getValue().find(t => t.id === id);
    return of(ticket).pipe(delay(200));
  }

  // ----------------------
  // Crear ticket
  // ----------------------
  createTicket(ticket: Partial<Ticket>): Observable<Ticket> {
    const current = this.ticketsSubject.getValue();
    const newTicket: Ticket = {
      id: Math.max(...current.map(t => t.id)) + 1,
      status: ticket.status || 'OPEN',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      ...ticket
    } as Ticket;

    const updatedList = [...current, newTicket];
    this.ticketsSubject.next(updatedList);
    this.saveTickets(updatedList);

    return of(newTicket).pipe(delay(200));
  }

  // ----------------------
  // Actualizar ticket
  // ----------------------
  updateTicket(id: number, ticket: Partial<Ticket>): Observable<Ticket | undefined> {
    const current = this.ticketsSubject.getValue();
    const index = current.findIndex(t => t.id === id);

    if (index === -1) {
      return of(undefined).pipe(delay(200)); // ID no encontrado
    }

    current[index] = { ...current[index], ...ticket, updatedAt: new Date().toISOString() };
    this.ticketsSubject.next([...current]);
    this.saveTickets([...current]);

    return of(current[index]).pipe(delay(200));
  }


  private cache$?: Observable<Ticket[]>;
   cacheTickets(params: any, tickets: Ticket[]): Observable<Ticket[]> {
     if (!this.cache$) {
       this.cache$ = of(tickets).pipe(delay(500), shareReplay(1));
     }
     return this.cache$;
   }

   private comments: Comment[] = JSON.parse(localStorage.getItem('comments') || '[]');

private saveComments() {
  localStorage.setItem('comments', JSON.stringify(this.comments));
}

// Obtener comentarios de un ticket
getComments(ticketId: number): Observable<Comment[]> {
  const ticketComments = this.comments.filter(c => c.ticketId === ticketId);
  return of(ticketComments).pipe(delay(300));
}

// Agregar comentario
addComment(ticketId: number, author: string, message: string): Observable<Comment> {
  const newComment: Comment = {
    id: this.comments.length ? Math.max(...this.comments.map(c => c.id)) + 1 : 1,
    ticketId,
    author,
    message,
    createdAt: new Date().toISOString()
  };
  this.comments.push(newComment);
  this.saveComments();
  return of(newComment).pipe(delay(300));
}
}