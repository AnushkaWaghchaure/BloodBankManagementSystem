import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Step {
  title: string;
  desc: string;
  icon: string; // path to icon in assets
}

@Component({
  selector: 'app-donation-steps',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './donation-steps.component.html',
  styleUrls: ['./donation-steps.component.css']
})
export class DonationStepsComponent {
  steps: Step[] = [
    {
      title: 'Registration Process',
      desc: 'Sign up and schedule your first with ease',
      icon: 'stepimg1.png'
    },
    {
      title: 'Health Screening',
      desc: 'A simple check-up to ensure you’re ready to donate',
      icon: 'stepimg2.png'
    },
    {
      title: 'Donation Day',
      desc: 'Relax as our professional staff guide you through',
      icon: 'stepimg3.png'
    }
  ];
}
