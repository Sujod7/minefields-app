import { Component, inject } from '@angular/core';
import { RouterModule, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService } from './services/auth.service';
import { Observable } from 'rxjs';
import { User } from '@angular/fire/auth';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterModule, CommonModule],
  template: `
    <nav class="bg-gray-800 p-4">
      <div class="container mx-auto flex justify-between items-center">
        <div class="text-white text-lg font-bold">
          <a routerLink="/">تطبيق الألغام</a>
        </div>
        <div class="flex items-center space-x-4">
          <a class="text-gray-300 hover:text-white" routerLink="/">الرئيسية</a>
          <ng-container *ngIf="(user$ | async) === null">
            <a class="text-gray-300 hover:text-white" routerLink="/login">تسجيل دخول</a>
            <a class="text-gray-300 hover:text-white" routerLink="/register">تسجيل</a>
          </ng-container>
          <ng-container *ngIf="(user$ | async) as user">
            <button (click)="logout()" class="bg-red-500 hover:bg-red-600 text-white font-bold py-2 px-4 rounded-full transition duration-300 ease-in-out transform hover:scale-105">
              تسجيل خروج
            </button>
          </ng-container>
        </div>
      </div>
    </nav>
    <div class="container mx-auto p-4 mt-4">
      <router-outlet></router-outlet>
    </div>
  `
})
export class App {
  private authService = inject(AuthService);
  private router = inject(Router);

  // 🔹 هذا حقل Observable من AuthService
  user$: Observable<User | null> = this.authService.user$;

  async logout() {
    try {
      await this.authService.logout();
      this.router.navigate(['/login']);
      console.log('تم تسجيل الخروج بنجاح.');
    } catch (error) {
      console.error('خطأ في تسجيل الخروج:', error);
    }
  }
}
