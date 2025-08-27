import { Routes } from '@angular/router';
import { LoginComponent } from './auth/login.component';
import { SignupComponent } from './auth/signup.component';
import { NotesListComponent } from './notes/notes-list.component';
// import { AuthGuard } from './core/auth.guard';

export const routes: Routes = [
{ path: 'login', component: LoginComponent },
{ path: 'signup', component: SignupComponent },
{ path: 'notes', component: NotesListComponent,
    //  canActivate:  [AuthGuard] 

},
{ path: '', pathMatch: 'full', redirectTo: 'notes' },
{ path: '**', redirectTo: 'notes' }
];
