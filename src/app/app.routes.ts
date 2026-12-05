import { Routes } from '@angular/router';
import { PersonalComponent } from './personal/personal.component';
import { AsistenciasComponent } from './asistencias/asistencias.component';
import { JustificacionesComponent } from './justificaciones/justificaciones.component';
import { ConfiguracionComponent } from './configuracion/configuracion.component';

export const routes: Routes = [
  { path: '', redirectTo: 'personal', pathMatch: 'full' },
  { path: 'personal', component: PersonalComponent },
  { path: 'asistencias', component: AsistenciasComponent },
  { path: 'justificaciones', component: JustificacionesComponent },
  { path: 'configuracion', component: ConfiguracionComponent },
  { path: '**', redirectTo: 'personal' }
];
