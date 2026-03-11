import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TicketsForm } from './tickets-form';

describe('TicketsForm', () => {
  let component: TicketsForm;
  let fixture: ComponentFixture<TicketsForm>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TicketsForm],
    }).compileComponents();

    fixture = TestBed.createComponent(TicketsForm);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
