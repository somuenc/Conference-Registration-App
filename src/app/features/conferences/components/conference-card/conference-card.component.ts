import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Conference } from '../../models/conference.model';

@Component({
  selector: 'app-conference-card',
  standalone: true,
  imports: [RouterLink],
  template: `
    <article>
      <h2>
          {{ conference().name }}
      </h2>

      <p> 
        {{ conference().description }} 
      </p>

      <p> 
        {{ conference().location }} 
      </p>

      <a
        [routerLink]="['/conferences', conference().id]"
        >
        View conference
      </a>
    </article>
  `,
})
export class ConferenceCardComponent {

  conference = input.required<Conference>();
}
