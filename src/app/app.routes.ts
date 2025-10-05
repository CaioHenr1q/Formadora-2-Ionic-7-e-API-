import { Routes } from '@angular/router';
import { HomePage } from './home/home.page';
import { InicioPage } from './inicio/inicio.page';

export const routes: Routes = [
  {
    path: '',
    component: InicioPage,
  },
  {
    path: 'inicio',
    loadComponent: () => import('./inicio/inicio.page').then( m => m.InicioPage)
  },
  {
    path: 'matricula',
    loadComponent: () => import('./matricula/matricula.page').then( m => m.MatriculaPage)
  },
  {
    path: 'home',
    loadComponent: () => import('./home/home.page').then( m => m.HomePage)
  },
];
