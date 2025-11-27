import { Routes } from '@angular/router';

import { Listado } from './pages/listado/listado';


export const routes: Routes = [
  { path: '', redirectTo: 'Inicio', pathMatch: 'full' },
  { path: 'Inicio', component: Formulario },
  { path: 'producto/listado', component:Listado },

  

];
