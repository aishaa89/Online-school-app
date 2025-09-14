import { Component, OnInit } from '@angular/core';
import { CurrencyServiceService } from '../../Services/currency-service.service';
import { Router } from '@angular/router';
import { AuthServiceService } from '../../Services/auth-service.service';

@Component({
  selector: 'app-pricing',
  templateUrl: './pricing.component.html',
  styleUrl: './pricing.component.scss'
})
export class PricingComponent implements OnInit{

selectedCurrency = 'USD';
currencies = ['EGP', 'EUR', 'GBP', 'USD'];
totalPrice: number = 0;

usercourses:any[]=[];

 

  constructor(private currencyService: CurrencyServiceService,
    private router: Router,private _AuthServiceService:AuthServiceService) {}

   ngOnInit() {
    const user = this._AuthServiceService.getDecodedToken();

    const allCart = JSON.parse(localStorage.getItem('cart') || '[]');

      if (user && user.email) {
       this.usercourses= allCart.filter((course: any) => course.userEmail === user.email);
      }
    
    this.getTotalPrice();

      
  }


 convertAllCourses(): void {
    this.currencyService.convertCourses(this.usercourses, this.selectedCurrency)
      .subscribe(updatedCourses => {
        this.usercourses = updatedCourses;
      });
  }

  onCurrencyChange(): void {
    this.convertAllCourses();
    this.getTotalPrice();
  }



   getTotalPrice(){
    const baseTotal = this.usercourses.reduce((sum, course) => sum + course.price, 0);
    const baseCurrency = this.usercourses[0].baseCurrency;
      this.currencyService.convertTotal(baseTotal, baseCurrency, this.selectedCurrency)
        .subscribe(converted => {
          this.totalPrice = converted;
        });
    
   }

clearCourses() {

 this.currencyService.clearCart();
  this.usercourses = [];
  this.totalPrice = 0; 
}


removeCourse(courseId: number){
  this.currencyService.removeCourse(courseId);
  this.usercourses = this.usercourses.filter(c => c.id !== courseId);
  this.getTotalPrice()
}


  checkout() {
  const checkoutData = {
    courses: this.usercourses,
    total: this.totalPrice,
    currency: this.selectedCurrency
  };

  console.log(checkoutData);
  localStorage.setItem('checkoutData', JSON.stringify(checkoutData));
  this.router.navigate(['/user/payment']);
}









}