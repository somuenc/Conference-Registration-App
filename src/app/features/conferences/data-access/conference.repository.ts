import { Observable } from "rxjs";
import { Conference } from "../models/conference.model";

export abstract class ConferenceRepository {
    abstract getAll(): Observable<Conference[]>;
}