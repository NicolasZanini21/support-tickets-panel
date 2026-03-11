import { Component, OnInit, signal, inject, DestroyRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { ReactiveFormsModule, FormControl, FormGroup, Validators } from '@angular/forms';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

import { TicketsServiceMock } from '../../../data-access/mocks/tickets.service.mock';
import { Ticket } from '../../../../../shared/models/ticket.model';
import { Comment } from '../../../../../shared/models/comment.model';

@Component({
  selector: 'app-tickets-detail',
  standalone: true,
  imports: [CommonModule, RouterModule, ReactiveFormsModule],
  template: `
    <div class="ticket-detail-container">
      <button (click)="goBack()">← Volver</button>

      <h2 *ngIf="ticket()">Ticket #{{ ticket()?.id }} - {{ ticket()?.title }}</h2>

      <div *ngIf="loading()">Actualizando ticket...</div>
      <div *ngIf="error()" class="error">Error al actualizar el ticket</div>

      <div class="ticket-info" *ngIf="ticket()">
        <label>Estado:</label>
        <select 
          [value]="ticket()?.status" 
          (change)="updateTicket('status', $any($event.target).value)">
          <option value="OPEN">OPEN</option>
          <option value="IN_PROGRESS">IN_PROGRESS</option>
          <option value="DONE">DONE</option>
        </select>

        <label>Prioridad:</label>
        <select 
          [value]="ticket()?.priority" 
          (change)="updateTicket('priority', $any($event.target).value)">
          <option value="LOW">LOW</option>
          <option value="MEDIUM">MEDIUM</option>
          <option value="HIGH">HIGH</option>
        </select>

        <p><strong>Categoría:</strong> {{ ticket()?.category }}</p>
        <p><strong>Responsable:</strong> {{ ticket()?.assignee }}</p>
        <p><strong>Creación:</strong> {{ ticket()?.createdAt | date:'short' }}</p>
        <p><strong>Última actualización:</strong> {{ ticket()?.updatedAt | date:'short' }}</p>
      </div>

      <hr />

      <h3>Comentarios</h3>
      <div *ngIf="commentLoading()">Agregando comentario...</div>
      <div *ngIf="commentError()" class="error">Error al agregar comentario</div>

      <ul>
        <li *ngFor="let comment of comments(); trackBy: trackById">
          <strong>{{ comment.author }}:</strong> {{ comment.message }} 
          <em>({{ comment.createdAt | date:'short' }})</em>
        </li>
      </ul>

      <form [formGroup]="commentForm" (ngSubmit)="addComment()">
        <input formControlName="message" placeholder="Nuevo comentario" />
        <button type="submit" [disabled]="commentForm.invalid || commentLoading()">Agregar</button>
        <div class="validation" *ngIf="commentForm.get('message')?.touched && commentForm.invalid">
          El comentario no puede estar vacío
        </div>
      </form>
    </div>
  `,
  styles: [`
    .ticket-detail-container {
      max-width: 700px;
      margin: 0 auto;
      padding: 1rem;
      font-family: Arial, sans-serif;
    }
    .ticket-info {
      display: flex;
      flex-direction: column;
      gap: 0.5rem;
      margin-bottom: 1rem;
    }
    label {
      font-weight: bold;
      margin-top: 0.5rem;
    }
    select, input {
      padding: 0.4rem;
      margin-top: 0.2rem;
      font-size: 1rem;
    }
    button {
      padding: 0.4rem 0.8rem;
      margin-top: 0.5rem;
      cursor: pointer;
    }
    .error {
      color: red;
      margin-bottom: 0.5rem;
    }
    .validation {
      color: orange;
      font-size: 0.85rem;
      margin-top: 0.2rem;
    }
    ul {
      list-style-type: none;
      padding-left: 0;
      margin-bottom: 1rem;
    }
    li {
      margin-bottom: 0.3rem;
    }
  `]
})
export class TicketsDetailComponent implements OnInit {

  private destroyRef = inject(DestroyRef);

  ticket = signal<Ticket | null>(null);
  comments = signal<Comment[]>([]);

  commentForm = new FormGroup({
    message: new FormControl('', Validators.required)
  });

  loading = signal(false);
  error = signal(false);
  commentLoading = signal(false);
  commentError = signal(false);

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private ticketsService: TicketsServiceMock
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    if (!id) return;

    // Cargar ticket
    this.ticketsService.getTicketById(id)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(t => this.ticket.set(t ?? null));

    // Cargar comentarios del ticket desde el service mock
    this.ticketsService.getComments(id)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(c => this.comments.set(c));
  }

  addComment() {
    if (this.commentForm.invalid || !this.ticket()) return;

    const currentTicket = this.ticket()!;
    const message = this.commentForm.value.message!;

    this.commentLoading.set(true);
    this.commentError.set(false);

    this.ticketsService.addComment(currentTicket.id, 'Usuario', message)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: c => {
          this.comments.set([...this.comments(), c]);
          this.commentForm.reset();
        },
        error: () => this.commentError.set(true),
        complete: () => this.commentLoading.set(false)
      });
  }

  updateTicket(field: 'status' | 'priority', value: string) {
    const currentTicket = this.ticket();
    if (!currentTicket?.id) return;

    const validStatus = ['OPEN', 'IN_PROGRESS', 'DONE'];
    const validPriority = ['LOW', 'MEDIUM', 'HIGH'];
    if ((field === 'status' && !validStatus.includes(value)) ||
        (field === 'priority' && !validPriority.includes(value))) return;

    this.loading.set(true);
    this.error.set(false);

    this.ticketsService.updateTicket(currentTicket.id, { [field]: value })
      .subscribe({
        next: t => this.ticket.set(t ?? currentTicket),
        error: () => this.error.set(true),
        complete: () => this.loading.set(false)
      });
  }

  goBack() {
    this.router.navigate(['/tickets'], { queryParams: this.route.snapshot.queryParams });
  }

  trackById(index: number, item: {id:number}) {
    return item.id;
  }
}