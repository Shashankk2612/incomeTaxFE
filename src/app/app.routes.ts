import { Routes } from '@angular/router';
import { Dashboard } from './dashboard/dashboard';
import { AboutUs } from './about-us/about-us';
import { ContactUs } from './contact-us/contact-us';
import { Courses } from './courses/courses';
import { authGuardGuard } from './auth-guard-guard';
import { AllLiveUpdates } from './all-live-updates/all-live-updates';
import { TaxTool } from './tax-tool/tax-tool';

export const routes: Routes = [
    {
        path: 'home',
        component: Dashboard
    },
    {
        path: 'about',
        component: AboutUs
    },
    {
        path: 'contact',
        component: ContactUs
    },
    {
        path: 'course',
        component: Courses
    },
    {
        path: 'tax',
        component: TaxTool
    },
    {
        path: 'updates',
        component: AllLiveUpdates
    },
    {
        path: 'admin',
        loadChildren: ()=> import('./admin-module/admin-module-module').then(a => a.AdminModuleModule),
        canActivate: [authGuardGuard]
    },
    {
        path: '**',
        redirectTo: 'home'
    }
];
