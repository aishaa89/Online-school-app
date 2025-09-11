import { Component } from '@angular/core';

@Component({
  selector: 'app-package-details',
  templateUrl: './package-details.component.html',
  styleUrls: ['./package-details.component.scss']
})
export class PackageDetailsComponent {

  packages = [
    {
      name: 'Pro Plan',
      description: 'Best for professionals and teams.',
      price: 29.99,
      duration: 'Monthly',
      features: [
        'Unlimited access',
        'Priority support',
        'Custom reports'
      ]
    },
    {
      name: 'Basic Plan',
      description: 'Good for personal use.',
      price: 9.99,
      duration: 'Monthly',
      features: [
        'Limited access',
        'Email support'
      ]
    },
    {
      name: 'Enterprise Plan',
      description: 'For large organizations.',
      price: 99.99,
      duration: 'Yearly',
      features: [
        'Unlimited access',
        'Dedicated support',
        'Custom integrations'
      ]
    }
  ];

  subscribe(selectedPackage: any) {
    console.log(`Subscribed to ${selectedPackage.name}`);
  }
}
