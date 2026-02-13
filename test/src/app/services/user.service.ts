import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map, retry, catchError, throwError, Observable } from 'rxjs';
import { environment } from '../environments/environment.prod';
import { User } from '../interfaces/User';

@Injectable({ providedIn: 'root' })
export class UserService {
  private readonly base = environment.apiBaseUrl;

  constructor(private http: HttpClient) { }

  getUsers(): Observable<User[]> {
    return this.http.get<User[]>(`${this.base}/User?limit=50`) //Note: If getUsers() is an HttpClient.get, it completes automatically, so no manual unsubscribe is needed.
    .pipe(
      retry({ count: 1, delay: 300 }),
      map(res => Array.isArray(res) ? res : []),
      catchError(err => {
        const msg = err?.message || 'Failed to fetch users';
        return throwError(() => new Error(msg));
      })
    );
  }
}
