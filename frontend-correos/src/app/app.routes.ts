import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./formulario-email/formulario-email.component').then(
        (m) => m.FormularioEmailComponent
      ),
    title: 'Enviar correo | Correos Masivos SENA',
  },
  {
    path: '**',
    redirectTo: '',
  },
];