import { Routes } from "@angular/router";


export const ATTENDEE_ROUTES: Routes = [
    {
        path: '',
        loadComponent: () => import('./pages/attendee-profile/attendee-profile.component').then(
            m => m.AttendeeProfileComponent
        )
    }
]