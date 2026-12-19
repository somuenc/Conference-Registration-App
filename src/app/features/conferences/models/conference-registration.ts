import { RegistrationStatus } from "./registration-status.enum";

export interface ConferenceRegistration {
    id: string;
    attendeeId: string;
    conferenceId: string;
    registrationDate: string;
    selectedSessionIds: string[];
    status: RegistrationStatus;
}
