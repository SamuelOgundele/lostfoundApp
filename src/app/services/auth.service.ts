import { Injectable } from '@angular/core';
import { AngularFireAuth } from '@angular/fire/compat/auth';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  constructor(private afAuth: AngularFireAuth) {}

  // 🔹 Sign up with email & password (Promise)
  async signUp(email: string, password: string): Promise<any> {
    try {
      return await this.afAuth.createUserWithEmailAndPassword(email, password);
    } catch (error) {
      throw error;
    }
  }

  // 🔹 Login with email & password (Promise)
  async login(email: string, password: string): Promise<any> {
    try {
      return await this.afAuth.signInWithEmailAndPassword(email, password);
    } catch (error) {
      throw error;
    }
  }

  // 🔹 Logout (Promise)
  async logout(): Promise<void> {
    return this.afAuth.signOut();
  }

  // 🔹 Observable of current user (real-time auth state)
  getUser(): Observable<any> {
    return this.afAuth.authState;
  }
}


