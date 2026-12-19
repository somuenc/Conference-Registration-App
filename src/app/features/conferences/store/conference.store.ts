import { Injectable, signal } from "@angular/core";
import { Conference } from "../models/conference.model";

@Injectable()
export class ConferenceStore {

  readonly conferences = signal<Conference[]>([]);

  readonly selectedConference =
    signal<Conference | null>(null);

}