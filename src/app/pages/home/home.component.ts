import { CommonModule } from '@angular/common';
import { Component, OnDestroy, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AboutComponent } from '../about/about.component';
import { OurServicesComponent } from '../our-services/our-services.component';
import { DonationStepsComponent } from '../donation-steps/donation-steps.component';
import { DonationTypesComponent } from '../donation-types/donation-types.component';
import { BloodDonationComponent } from '../blood-donation/blood-donation.component';
import { EventandcollaborationComponent } from '../eventandcollaboration/eventandcollaboration.component';


@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule,FormsModule,AboutComponent,OurServicesComponent,DonationStepsComponent,DonationTypesComponent,BloodDonationComponent , EventandcollaborationComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent implements OnInit, OnDestroy {

images=[
  'Img1.jpeg',
  'Img3.jpeg'
  ];

  currentIndex = 0;
  intervalId: any;

  next() {
    this.currentIndex = (this.currentIndex + 1) % this.images.length;
  }

  prev() {
    this.currentIndex =
      (this.currentIndex - 1 + this.images.length) % this.images.length;
  }

  startAutoSlide() {
    this.intervalId = setInterval(() => {
      this.next();
    }, 3000); // change every 3 sec
  }

  stopAutoSlide() {
    if (this.intervalId) {
      clearInterval(this.intervalId);
      this.intervalId = null;
    }
  }

  ngOnInit() {
    this.startAutoSlide();
  }

  ngOnDestroy() {
    this.stopAutoSlide();
  }

}
