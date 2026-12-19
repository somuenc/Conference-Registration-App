import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ConferenceListContainerComponent } from './conference-list-container.component';

describe('ConferenceListContainerComponent', () => {
  let component: ConferenceListContainerComponent;
  let fixture: ComponentFixture<ConferenceListContainerComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ConferenceListContainerComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(ConferenceListContainerComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
