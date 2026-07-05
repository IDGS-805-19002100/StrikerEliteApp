import { Routes } from '@angular/router';
import { Inicio } from './components/inicio/inicio';
import { ListadoProductosComponent } from './components/listado-productos/listado-productos';

export const routes: Routes = [
    { path: '', redirectTo: 'inicio', pathMatch: 'full' },
    { path: 'inicio', component: Inicio },
    { path: 'productos', component: ListadoProductosComponent }
];
