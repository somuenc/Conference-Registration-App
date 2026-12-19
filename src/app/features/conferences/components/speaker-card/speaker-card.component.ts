import { Component, input } from '@angular/core';
import { Speaker } from '../../models/speaker.model';

@Component({
  selector: 'app-speaker-card',
  templateUrl: './speaker-card.component.html',
  standalone: true,
})
export class SpeakerCardComponent {

  speaker = input.required<Speaker>();

}
