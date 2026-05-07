import { Routes } from '@angular/router';
import { HomeComponent } from './view/elements/home/home';
import { FavoritesComponent } from './view/elements/favorites/favorites';

export const routes: Routes = [
    { path: '', component: HomeComponent },
    { path: 'favorites', component: FavoritesComponent }
];
