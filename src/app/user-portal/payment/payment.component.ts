import { Component } from '@angular/core';
import { PaymentService } from '../../Services/payment.service';

@Component({
  selector: 'app-payment',
  templateUrl: './payment.component.html',
  styleUrl: './payment.component.scss'
})
export class PaymentComponent {
amount: number = 0;
  currency: string = 'USD';
  currencies = ['USD', 'EUR', 'EGP', 'GBP'];

  card = {
    number: '',
    expiry: '',
    cvv: ''
  };

  convertedAmount: number | null = null;
  schoolCurrency = 'USD'; // School bank’s currency

  constructor(private paymentService: PaymentService) {}

  calculateConversion() {
    if (this.amount > 0) {
      this.convertedAmount = this.paymentService.convertCurrency(
        this.amount,
        this.currency,
        this.schoolCurrency
      );
    }
  }

  payNow() {
    if (!this.card.number || !this.card.expiry || !this.card.cvv) {
      alert('Please fill in all card details!');
      return;
    }

    this.paymentService.processPayment(this.amount, this.currency, this.card)
      .subscribe((res: any) => {
        if (res.success) {
          alert(res.message + ` (Converted to ${this.convertedAmount} ${this.schoolCurrency})`);
        }
      });
  }
}

