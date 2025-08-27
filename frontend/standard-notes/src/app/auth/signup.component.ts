import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../core/auth.service';

@Component({
selector: 'app-signup',
standalone: true,
imports: [CommonModule, FormsModule],
template: `
<h2>Signup</h2>
<form (ngSubmit)="submit()">
<input [(ngModel)]="email" name="email" placeholder="Email" required>
<input [(ngModel)]="password" name="password" type="password" placeholder="Password" required>
<button type="submit">Create Account</button>
<a routerLink="/login">Have an account? Login</a>
</form>
`
})
export class SignupComponent {
email = ''; password = '';
constructor(private auth: AuthService, private router: Router) {}
  submit(){
    this.auth.signup(this.email, this.password).subscribe({ next: () => this.router.navigate(['/notes']) });
  }
}
