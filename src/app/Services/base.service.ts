import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export abstract class BaseService {
  protected apiUrl = ''; 

  constructor(protected http: HttpClient) {}

  protected get<T>(url: string = ''): Observable<T> {
    return this.http.get<T>(`${this.apiUrl}${url}`);
  }

  protected post<T>(url: string = '', data: any): Observable<T> {
    return this.http.post<T>(`${this.apiUrl}${url}`, data);
  }

  protected put<T>(url: string = '', data: any): Observable<T> {
    return this.http.put<T>(`${this.apiUrl}${url}`, data);
  }

  protected delete<T>(url: string = ''): Observable<T> {
    return this.http.delete<T>(`${this.apiUrl}${url}`);
  }
}
