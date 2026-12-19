import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ConferenceRegistrationComponent } from './conference-registration.component';

describe('ConferenceRegistrationComponent', () => {
  let component: ConferenceRegistrationComponent;
  let fixture: ComponentFixture<ConferenceRegistrationComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ConferenceRegistrationComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(ConferenceRegistrationComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
