import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ConferenceSpeakersComponent } from './conference-speakers.component';

describe('ConferenceSpeakersComponent', () => {
  let component: ConferenceSpeakersComponent;
  let fixture: ComponentFixture<ConferenceSpeakersComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ConferenceSpeakersComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(ConferenceSpeakersComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
