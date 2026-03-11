import {
  Component,
  OnInit,
  signal,
  DestroyRef,
  inject
} from '@angular/core';

import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormControl } from '@angular/forms';

import {
  debounceTime,
  distinctUntilChanged,
  catchError,
  finalize,
  combineLatest,
  startWith,
  of
} from 'rxjs';

import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

import { TicketsServiceMock } from '../../data-access/mocks/tickets.service.mock';
import { Ticket } from '../../../../shared/models/ticket.model';

import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-tickets-list',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  templateUrl: './tickets-list.html',
  styleUrls: ['./tickets-list.css']
})
export class TicketsListComponent implements OnInit {

  private destroyRef = inject(DestroyRef);

  tickets = signal<Ticket[]>([]);
  loading = signal(false);
  error = signal(false);

  // Formularios de filtros
  searchControl = new FormControl('');
  statusControl = new FormControl('');
  priorityControl = new FormControl('');
  categoryControl = new FormControl('');
  assigneeControl = new FormControl('');

  sortBy = signal<'updatedAt' | 'priority'>('updatedAt');

  // Paginación
  page = signal(1);
  pageSize = 10;
  total = signal(0);

  constructor(
    private ticketsService: TicketsServiceMock,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    // 🔹 Cargar filtros y página desde URL
    this.route.queryParams
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(params => {
        this.searchControl.setValue(params['search'] || '', { emitEvent: false });
        this.statusControl.setValue(params['status'] || '', { emitEvent: false });
        this.priorityControl.setValue(params['priority'] || '', { emitEvent: false });
        this.categoryControl.setValue(params['category'] || '', { emitEvent: false });
        this.assigneeControl.setValue(params['assignee'] || '', { emitEvent: false });
        const sortParam = params['sort'] === 'priority' ? 'priority' : 'updatedAt';
        this.sortBy.set(sortParam);
        this.page.set(Number(params['page']) || 1);

        this.loadTickets();
      });

    // 🔹 Combinar filtros
    combineLatest([
      this.searchControl.valueChanges.pipe(startWith(this.searchControl.value), debounceTime(400), distinctUntilChanged()),
      this.statusControl.valueChanges.pipe(startWith(this.statusControl.value), distinctUntilChanged()),
      this.priorityControl.valueChanges.pipe(startWith(this.priorityControl.value), distinctUntilChanged()),
      this.categoryControl.valueChanges.pipe(startWith(this.categoryControl.value), distinctUntilChanged()),
      this.assigneeControl.valueChanges.pipe(startWith(this.assigneeControl.value), distinctUntilChanged()),
    ])
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(() => {
        this.page.set(1); // reset página al cambiar filtros
        this.loadTickets();
      });
  }

  // 🔹 Cargar tickets con filtros, paginación y sort
  loadTickets() {
    // Asegurar tipos correctos
    const sort: 'updatedAt' | 'priority' = this.sortBy() === 'priority' ? 'priority' : 'updatedAt';
    const params = {
      search: this.searchControl.value || undefined,
      status: this.statusControl.value || undefined,
      priority: this.priorityControl.value || undefined,
      category: this.categoryControl.value || undefined,
      assignee: this.assigneeControl.value || undefined,
      sort
    };

    this.loading.set(true);
    this.error.set(false);

    this.ticketsService.getTickets(params)
      .pipe(
        catchError(() => { this.error.set(true); return of([]); }),
        finalize(() => this.loading.set(false)),
        takeUntilDestroyed(this.destroyRef)
      )
      .subscribe(tickets => {
        this.total.set(tickets.length);
        this.applyPagination(tickets);
        this.updateUrl();
      });
  }

  applyPagination(tickets: Ticket[]) {
    const start = (this.page() - 1) * this.pageSize;
    const end = start + this.pageSize;
    const filteredSorted = this.sortTickets(tickets).slice(start, end);
    this.tickets.set(filteredSorted);
  }

  changePage(newPage: number) {
    if (newPage < 1 || newPage > this.totalPages() || newPage === this.page()) return;
    this.page.set(newPage);
    this.loadTickets();
    this.updateUrl();
  }

  totalPages() {
    return Math.ceil(this.total() / this.pageSize);
  }

  updateUrl() {
    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: {
        search: this.searchControl.value || undefined,
        status: this.statusControl.value || undefined,
        priority: this.priorityControl.value || undefined,
        category: this.categoryControl.value || undefined,
        assignee: this.assigneeControl.value || undefined,
        sort: this.sortBy(),
        page: this.page()
      },
      queryParamsHandling: 'merge'
    });
  }

  sortTickets(tickets: Ticket[]): Ticket[] {
    return tickets.sort((a, b) => {
      if (this.sortBy() === 'updatedAt') {
        return new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime();
      }
      if (this.sortBy() === 'priority') {
        const order: Record<string, number> = { HIGH: 3, MEDIUM: 2, LOW: 1 };
        return order[b.priority] - order[a.priority];
      }
      return 0;
    });
  }
  applyFilters() {
  this.page.set(1); // reiniciar a la página 1 al filtrar
  this.loadTickets();
}

  retry() {
    this.loadTickets();
  }

  trackById(index: number, ticket: Ticket) {
    return ticket.id;
  }

  goToTicket(id: number) {
    this.router.navigate(['/tickets', id], {
      queryParams: this.route.snapshot.queryParams
    });
  }
  goToNewTicket() {
  this.router.navigate(['/tickets/new'], {
    queryParams: this.route.snapshot.queryParams
  });
}
}