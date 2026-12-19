import { RenderMode, ServerRoute } from '@angular/ssr';

export const serverRoutes: ServerRoute[] = [
    {
        path: 'conferences/:conferenceId',
        renderMode: RenderMode.Server
    },
    {
        path: 'conferences/:conferenceId/sessions',
        renderMode: RenderMode.Server
    },
    {
        path: 'conferences/:conferenceId/speakers',
        renderMode: RenderMode.Server
    },
    {
        path: 'conferences/:conferenceId/register',
        renderMode: RenderMode.Server
    }
];
