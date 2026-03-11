import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', redirectTo: '/tickets', pathMatch: 'full' },

  {
    path: 'tickets',
    loadComponent: () =>
      import('./features/tickets/ui/ticket-list/tickets-list')
        .then(m => m.TicketsListComponent)
  },

  {
    path: 'tickets/new',
    loadComponent: () =>
      import('./features/tickets/ui/ticket-form/tickets-form')
        .then(m => m.TicketsFormComponent)
  },

  {
    path: 'tickets/:id',
    loadComponent: () =>
      import('./features/tickets/ui/tickets-detail/tickets-detail/ticket-detail')
        .then(m => m.TicketsDetailComponent)
  },

  {
    path: 'tickets/:id/edit',
    loadComponent: () =>
      import('./features/tickets/ui/ticket-form/tickets-form')
        .then(m => m.TicketsFormComponent)
  },

  { path: '**', redirectTo: '/tickets' }
];
