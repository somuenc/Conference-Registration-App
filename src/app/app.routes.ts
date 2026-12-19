import { Routes } from "@angular/router";


export const routes: Routes = [
    
    {
        path: '',
        redirectTo: '/conferences',
        pathMatch: 'full'
    },

    {
        path: 'conferences',
        loadChildren: () => 
            import(
                './features/conferences/conference.routes'
            ).then(
                routes => routes.CONFERENCE_ROUTES
            )
    },

    {
        path: 'profile',
        loadChildren: () => 
            import(
                './features/attendee-profile/attendee.routes'
            ).then(
                routes => routes.ATTENDEE_ROUTES
            )
    },

    {
        path: '**',
        redirectTo: 'conferences'
    }
]