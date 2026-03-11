import { bootstrapApplication } from '@angular/platform-browser';
import { AppComponent } from './app/app.component';
import { provideRouter } from '@angular/router';
import { routes } from './app/app.routes';
import { provideHttpClient } from '@angular/common/http';
import { TicketsService } from './app/features/tickets/data-access/tickets.service';
import { TicketsServiceMock } from './app/features/tickets/data-access/mocks/tickets.service.mock';

bootstrapApplication(AppComponent, {
  providers: [
    provideRouter(routes),
    provideHttpClient(),
    { provide: TicketsService, useClass: TicketsServiceMock } // <-- usamos el mock
  ]
});