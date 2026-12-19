import { Component, input, output } from '@angular/core';
import { ConferenceSession } from '../../models/conference-session.model';

@Component({
  selector: 'app-session-card',
  standalone: true,
  templateUrl: './session-card.component.html',
})
export class SessionCardComponent {
  session = input.required<ConferenceSession>();

  selected = input(false);

  addSession = output<string>();
  removeSession = output<string>();
}
