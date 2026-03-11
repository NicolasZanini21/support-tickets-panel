import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormGroup, FormControl, Validators, ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { TicketsServiceMock } from '../../data-access/mocks/tickets.service.mock'; // Usando el Mock
import { Ticket } from '../../../../shared/models/ticket.model';

@Component({
  selector: 'app-tickets-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  templateUrl: './tickets-form.html',
  styleUrls: ['./tickets-form.css']
})
export class TicketsFormComponent implements OnInit {

  ticketForm!: FormGroup;
  isEdit = false;
  ticketId?: number;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private ticketsService: TicketsServiceMock  // Usando TicketsServiceMock
  ) {}

  ngOnInit(): void {
    this.ticketId = Number(this.route.snapshot.paramMap.get('id'));
    this.isEdit = !!this.ticketId; // Si tiene id, es edición

    this.ticketForm = new FormGroup({
      title: new FormControl('', [Validators.required, Validators.minLength(5)]),
      description: new FormControl('', [Validators.required, Validators.minLength(20)]),
      category: new FormControl('TECH', Validators.required),
      priority: new FormControl('LOW', Validators.required),
      assignee: new FormControl('', Validators.required),
      status: new FormControl('OPEN') // solo para editar
    });

    // Si estamos en edición, cargamos el ticket a editar
    if (this.isEdit) {
      this.ticketsService.getTicketById(this.ticketId!).subscribe(t => {
        if (t) { // Si encontramos el ticket
          this.ticketForm.patchValue(t); // Poner los valores en el formulario
        }
      });
    }
  }

  saveTicket() {
    if (this.ticketForm.invalid) return; // Si el formulario es inválido, no guardamos

    const ticketData = this.ticketForm.value; // Obtenemos los datos del formulario

    if (this.isEdit) {
      // Si estamos editando, actualizamos el ticket
      this.ticketsService.updateTicket(this.ticketId!, ticketData).subscribe(() => {
        alert('Ticket actualizado');
        this.router.navigate(['/tickets']); // Regresamos al listado
      });
    } else {
      // Si estamos creando, lo agregamos
      this.ticketsService.createTicket(ticketData).subscribe(() => {
        alert('Ticket creado');
        this.router.navigate(['/tickets']); // Regresamos al listado
      });
    }
  }
}