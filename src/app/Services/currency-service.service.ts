import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class CurrencyServiceService {

    private apiUrl = 'https://open.er-api.com/v6/latest'; 
     

  constructor(private _httpClient:HttpClient) { }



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
          basePrice: course.basePrice * rate,
          baseCurrency:targetCurrency
        }));
      })
    );
  // convert(amount: number, targetCurrency: string,baseCurrency: string): Observable<number> {
  //   return this.getRates(baseCurrency).pipe(
  //     map(data => {
  //       const rate = data.rates[targetCurrency];
  //       return amount * rate;
  //     })
  //   );
  // }



   
  }

}
