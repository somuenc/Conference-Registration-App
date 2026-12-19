import { Injectable, Service } from '@angular/core';
import { Observable, of } from 'rxjs';
import { Conference } from '../models/conference.model';

@Injectable({
  providedIn: 'root',
})

export class ConferenceDataService {

    getConferences(): Observable<Conference[]> {
        return of(CONFERENCES);
    }

    getConference(conferenceId: string): Observable<Conference | undefined> {
}
