import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TicketsDetailComponent } from './TicketsDetailComponent';

describe('TicketsDetail', () => {
  let component: TicketsDetailComponent;
  let fixture: ComponentFixture<TicketsDetailComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TicketsDetailComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(TicketsDetailComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
