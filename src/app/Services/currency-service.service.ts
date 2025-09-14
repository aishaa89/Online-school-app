import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map, Observable } from 'rxjs';
import { AuthServiceService } from './auth-service.service';

@Injectable({
  providedIn: 'root'
})
export class CurrencyServiceService {

    private apiUrl = 'https://open.er-api.com/v6/latest'; 
     

  constructor(private _httpClient:HttpClient,private _AuthServiceService:AuthServiceService) { }



 getRates(base: string): Observable<any> {
    return this._httpClient.get<any>(`${this.apiUrl}?base=${base}`);
  }


convertCourses(courses: any[], targetCurrency: string): Observable<any[]> {
    const baseCurrency = courses[0]?.baseCurrency || 'USD';

    return this.getRates(baseCurrency).pipe(
      map(data => {
        console.log('API Response:', data);
        const rate = data.rates[targetCurrency];
        return courses.map(course => ({
          ...course,
          price: course.price * rate,
          baseCurrency:targetCurrency
        }));
      })
    );
  }

  convertTotal(total: number, from: string, to: string): Observable<number> {
  return this.getRates(from).pipe(
    map(data => {
      const rate = data.rates[to];
      return total * rate;
    })
  );
}



clearCart(){
   const user = this._AuthServiceService.getDecodedToken();
    if (!user) return;

    let cart = JSON.parse(localStorage.getItem('cart') || '[]');
    cart = cart.filter((item: any) => item.userEmail !== user.email);

    localStorage.setItem('cart', JSON.stringify(cart));
  }



   removeCourse(courseId: number) {
    const user = this._AuthServiceService.getDecodedToken();
    if (!user) return;
    let cart = JSON.parse(localStorage.getItem('cart') || '[]');
    cart = cart.filter(
      (item: any) => !(item.id === courseId && item.userEmail === user.email)
    );

    localStorage.setItem('cart', JSON.stringify(cart));
  }
}


