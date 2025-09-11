import { Injectable } from '@angular/core';
import { of } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class PaymentService {
  private exchangeRates: { [key: string]: number } = {
    USD: 1,
    EUR: 0.92,
    EGP: 48,
    GBP: 0.78
  };

  constructor() {}

  /**
   * Convert amount from local currency to target currency
   */
  convertCurrency(amount: number, from: string, to: string) {
    const fromRate = this.exchangeRates[from];
    const toRate = this.exchangeRates[to];

    if (!fromRate || !toRate) {
      throw new Error(`Conversion rate not available for ${from} or ${to}`);
    }

    return (amount / fromRate) * toRate;
  }

  /**
   * Simulate processing a payment
   */
  processPayment(amount: number, currency: string, card: any) {
    console.log('Processing payment...', { amount, currency, card });

    // Mock async API call (replace with real payment gateway SDK later)
    return of({
      success: true,
      message: `Payment of ${amount} ${currency} successful with card ending in ${card.number.slice(-4)}`
    });
  }
}
