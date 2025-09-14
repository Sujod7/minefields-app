import { Injectable } from '@angular/core';
import { Auth, User, signInWithEmailAndPassword, createUserWithEmailAndPassword, signOut, onAuthStateChanged } from '@angular/fire/auth';
import { BehaviorSubject, Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private _user$ = new BehaviorSubject<User | null>(null);

  constructor(private auth: Auth) {
    // متابعة حالة تسجيل الدخول
    onAuthStateChanged(this.auth, (user: User | null) => this._user$.next(user));
  }

  // Observable لحالة المستخدم
  get user$(): Observable<User | null> {
    return this._user$.asObservable();
  }

  // تسجيل دخول
  async login(email: string, password: string): Promise<User> {
    const credential = await signInWithEmailAndPassword(this.auth, email, password);
    return credential.user;
  }

  // تسجيل مستخدم جديد
  async register(email: string, password: string): Promise<User> {
    const credential = await createUserWithEmailAndPassword(this.auth, email, password);
    return credential.user;
  }

  // تسجيل خروج
  async logout(): Promise<void> {
    await signOut(this.auth);
  }

  // جلب توكين Firebase
  async getIdToken(): Promise<string | null> {
    return this.auth.currentUser ? await this.auth.currentUser.getIdToken() : null;
  }
}
