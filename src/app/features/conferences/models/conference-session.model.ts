export interface ConferenceSession {
    id: string;
    conferenceId: string;
    title: string;
    description: string;
    speakerId: string;
    startTime: string;
    endTime: string;
    capacity: number;
    availableSeats: number;
}