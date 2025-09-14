import { Routes } from '@angular/router';
import { LoginComponent } from './components/login.component';
import { RegisterComponent } from './components/register.component';
import { MinefieldComponent } from './components/minefield.component';
import { authGuard } from './services/auth.guard';

export const routes: Routes = [
  { path: '', component: MinefieldComponent, canActivate: [authGuard] },
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },
  { path: '**', redirectTo: '' }
];
