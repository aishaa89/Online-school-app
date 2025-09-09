import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { delay,tap } from 'rxjs/operators';
import { JwtHelperService } from '@auth0/angular-jwt';
@Injectable({
  providedIn: 'root'
})
export class AuthServiceService {

 private jwtHelper: JwtHelperService = new JwtHelperService();
 private readonly TOKEN_KEY = 'jwt_token';


  constructor() {
     if(!localStorage.getItem('users')){
        localStorage.setItem('users',JSON.stringify([]));
     }
   }



SignUp(data:any,role:string){
     
       const users=JSON.parse(localStorage.getItem('users')||'[]');
            
         if(users.some((u:any)=>u.email===data.value.email)){
            return false;
         }else{
          users.push({...data.value,role});
         localStorage.setItem('users', JSON.stringify(users));
       return true;
      }
      
   
    

  }






   login(data:any):Observable<boolean>{
    const getusers=JSON.parse(localStorage.getItem('users')||'[]');
    for(let user of getusers){
    if (data.value.email === user.email && data.value.password === user.password) {
      const mockToken = this.generateMockJwt(data.value.email,user.role,user.username);
      localStorage.setItem(this.TOKEN_KEY, mockToken);
           return of(true).pipe(delay(500));;
    }
    
  }
    return of(false).pipe(delay(500));;
  }



  logout(): void {
    localStorage.removeItem(this.TOKEN_KEY);
  }

  getToken(): string | null {
    return localStorage.getItem(this.TOKEN_KEY);
  }

  isAuthenticated(): boolean {
    const token = this.getToken();
    return token !== null && !this.jwtHelper.isTokenExpired(token);
  }

private generateMockJwt(email: string,role:string,username:string): string {
    const header = btoa(JSON.stringify({ alg: 'HS256', typ: 'JWT' }));
    const payload = btoa(JSON.stringify({
      email: email,
      role: role,
      username:username,
      iat: Math.floor(Date.now() / 1000),
      exp: Math.floor(Date.now() / 1000) + (60 * 60) // 1 hour expiration
    }));
    return `${header}.${payload}.mockSignature`; // Add a placeholder signature
  }

  

    getDecodedToken(): any {
        const token = this.getToken();
        if (token) {
          try {
            const parts = token.split('.');
            if (parts.length !== 3) {
              throw new Error('Invalid JWT format');
            }
             const payload = parts[1];
            const decodedPayload = atob(payload);
            return JSON.parse(decodedPayload);
          } catch (error) {
            console.error('Error decoding JWT:', error);
            return null;
          }
        }
        
      }

}
