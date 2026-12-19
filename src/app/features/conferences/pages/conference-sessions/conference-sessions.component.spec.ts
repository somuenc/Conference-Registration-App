import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ConferenceSessionsComponent } from './conference-sessions.component';

describe('ConferenceSessionsComponent', () => {
  let component: ConferenceSessionsComponent;
  let fixture: ComponentFixture<ConferenceSessionsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ConferenceSessionsComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(ConferenceSessionsComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
