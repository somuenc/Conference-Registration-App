import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ConferenceCardComponent } from './conference-card.component';

describe('ConferenceCardComponent', () => {
  let component: ConferenceCardComponent;
  let fixture: ComponentFixture<ConferenceCardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ConferenceCardComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(ConferenceCardComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
