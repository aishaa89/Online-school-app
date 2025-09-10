import { Component } from '@angular/core';
import { CurrencyServiceService } from '../../Services/currency-service.service';
@Component({
  selector: 'app-pricing',
  templateUrl: './pricing.component.html',
  styleUrl: './pricing.component.scss'
})
export class PricingComponent {

selectedCurrency = 'USD';
currencies = ['EGP', 'EUR', 'GBP', 'USD'];
totalPrice: number = 0;


  courses = [
  { id: 1, name: 'Angular Basics', basePrice: 100, baseCurrency: 'USD'},
  { id: 2, name: 'React Mastery', basePrice: 120, baseCurrency: 'USD'},
  { id: 3, name: 'Node.js Essentials', basePrice: 90, baseCurrency: 'USD'}
];


  constructor(private currencyService: CurrencyServiceService) {}

 convertAllCourses(): void {
    this.currencyService.convertCourses(this.courses, this.selectedCurrency)
      .subscribe(updatedCourses => {
        this.courses = updatedCourses;
      });
  }

  onCurrencyChange(): void {
    this.convertAllCourses();
  }



getTotalPrice(){
  
}
}