import { Routes } from "@angular/router";

export const CONFERENCE_ROUTES: Routes = [
    {
        path: ':conferenceId',
        loadComponent: () =>
            import(
                './pages/conference-details/conference-details.component'
            ).then(
                m => m.ConferenceDetailsComponent
            ),
        children: [
            {
                path: 'sessions',
                loadComponent: () =>
                    import(
                        './pages/conference-sessions/conference-sessions.component'
                    ).then(
                        m => m.ConferenceSessionsComponent
                    )
            },


            {
                path: 'speakers',
                loadComponent: () =>
                    import(
                        './pages/conference-speakers/conference-speakers.component'
                    ).then(
                        m => m.ConferenceSpeakersComponent
                    )
            },

            {
                path: 'register',
                loadComponent: () =>
                    import(
                        './pages/conference-registration/conference-registration.component'
                    ).then(
                        m => m.ConferenceRegistrationComponent
                    )
            }
        ]
    }
]