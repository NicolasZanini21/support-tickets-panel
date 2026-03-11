import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, BehaviorSubject } from 'rxjs';
import { tap } from 'rxjs/operators';
import { Ticket } from '../../../shared/models/ticket.model';

export interface TicketQueryParams {
  search?: string;
  status?: string;
  priority?: string;
  category?: string;
  assignee?: string;
}

@Injectable({ providedIn: 'root' })
export class TicketsService {

  private readonly apiUrl = '/api/tickets';

  // 🔥 Observable compartido de tickets
  private ticketsSubject = new BehaviorSubject<Ticket[]>([]);
  tickets$ = this.ticketsSubject.asObservable();

  constructor(private http: HttpClient) {}

  // Carga tickets desde backend y actualiza el subject
  getTickets(query: TicketQueryParams = {}): Observable<Ticket[]> {
    let params = new HttpParams();
    Object.entries(query).forEach(([key, value]) => {
      if (value !== undefined && value !== null && value !== '') {
        params = params.set(key, value);
      }
    });

    return this.http.get<Ticket[]>(this.apiUrl, { params }).pipe(
      tap(t => this.ticketsSubject.next(t)) // 🔥 actualiza la lista interna
    );
  }

  getTicketById(id: number): Observable<Ticket> {
    return this.http.get<Ticket>(`${this.apiUrl}/${id}`);
  }

  createTicket(ticket: Partial<Ticket>): Observable<Ticket> {
    return this.http.post<Ticket>(this.apiUrl, ticket).pipe(
      tap(newTicket => {
        // 🔥 agregar el ticket creado al BehaviorSubject
        const current = this.ticketsSubject.getValue();
        this.ticketsSubject.next([...current, newTicket]);
      })
    );
  }

  updateTicket(id: number, ticket: Partial<Ticket>): Observable<Ticket> {
    return this.http.put<Ticket>(`${this.apiUrl}/${id}`, ticket).pipe(
      tap(updatedTicket => {
        const current = this.ticketsSubject.getValue();
        const index = current.findIndex(t => t.id === id);
        if (index !== -1) {
          current[index] = updatedTicket;
          this.ticketsSubject.next([...current]);
        }
      })
    );
  }
}