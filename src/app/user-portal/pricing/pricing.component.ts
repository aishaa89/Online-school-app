import { Component, OnInit } from '@angular/core';
import { CurrencyServiceService } from '../../Services/currency-service.service';
import { Router } from '@angular/router';
@Component({
  selector: 'app-pricing',
  templateUrl: './pricing.component.html',
  styleUrl: './pricing.component.scss'
})
export class PricingComponent implements OnInit{

selectedCurrency = 'USD';
currencies = ['EGP', 'EUR', 'GBP', 'USD'];
totalPrice: number = 0;


  courses = [
  { id: 1, name: 'Angular Basics', basePrice: 100, baseCurrency: 'USD'},
  { id: 2, name: 'React Mastery', basePrice: 120, baseCurrency: 'USD'},
  { id: 3, name: 'Node.js Essentials', basePrice: 90, baseCurrency: 'USD'}
];


  constructor(private currencyService: CurrencyServiceService,private router: Router) {}

   ngOnInit() {
    this.getTotalPrice();
  }

 convertAllCourses(): void {
    this.currencyService.convertCourses(this.courses, this.selectedCurrency)
      .subscribe(updatedCourses => {
        this.courses = updatedCourses;
      });
  }

  onCurrencyChange(): void {
    this.convertAllCourses();
    this.getTotalPrice();
  }



   getTotalPrice(){
    const baseTotal = this.courses.reduce((sum, course) => sum + course.basePrice, 0);
    const baseCurrency = this.courses[0].baseCurrency;
      this.currencyService.convertTotal(baseTotal, baseCurrency, this.selectedCurrency)
        .subscribe(converted => {
          this.totalPrice = converted;
        });
    
   }

clearCourses() {
  this.courses = [];
  this.totalPrice = 0; 
}


removeCourse(courseId: number){
  this.courses = this.courses.filter(c => c.id !== courseId);
  this.getTotalPrice()
}


  checkout() {
  const checkoutData = {
    courses: this.courses,
    total: this.totalPrice,
    currency: this.selectedCurrency
  };

  console.log(checkoutData);
  localStorage.setItem('checkoutData', JSON.stringify(checkoutData));
  this.router.navigate(['/user']);
}
}