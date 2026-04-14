import { Routes } from '@angular/router';
import { HomePageComponent } from './shared/pages/home-page/home-page.component';
import { CountryLayoutComponent } from './country/layouts/HomeLayout/HomeLayout.component';
import { BycapitalPageComponent } from './country/pages/bycapital-page/bycapital-page.component';

export const routes: Routes = [

    {
        path: '',
        component: HomePageComponent,
    },
    {
        path: 'country',
        loadChildren: () => import('./country/country.routes')
    },
    {
        path: '**',
        redirectTo: ''
    }
];
