import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';

export const routes: Routes = [
  { path: 'cadastro', component: HomeComponent },
  { path: '', redirectTo: 'cadastro', pathMatch: 'full' }, // Redireciona para home
];